from __future__ import annotations

from .audit import AuditLog
from .client import InstagramClient
from .config import PublisherConfig
from .errors import ApprovalRequired
from .models import MediaType, PublishManifest, PublishResult
from .job_ledger import JobLedger


class PublishingWorkflow:
    def __init__(self, config: PublisherConfig, client: InstagramClient | None = None):
        self.config = config
        self.client = client or InstagramClient(config)
        self.audit = AuditLog(config.audit_log_path)
        self.ledger = JobLedger(config.ledger_path)

    def validate(self, manifest: PublishManifest, *, resolve_dns: bool | None = None) -> None:
        manifest.validate_runtime_hosts(
            self.config.allowed_media_hosts,
            self.config.validate_media_dns if resolve_dns is None else resolve_dns,
        )

    def publish(
        self,
        manifest: PublishManifest,
        *,
        human_approved: bool,
        confirm_live: bool,
    ) -> PublishResult:
        self.validate(manifest)
        if not manifest.review.approved or not manifest.review.rights_confirmed or not manifest.review.disclosure_reviewed:
            raise ApprovalRequired("Manifest belum memiliki approval, rights confirmation, dan disclosure review")
        if not human_approved:
            raise ApprovalRequired("Flag CLI --human-approved wajib diberikan")
        if not confirm_live or not self.config.live_publish_enabled:
            raise ApprovalRequired("Live publish memerlukan --confirm-live dan IG_LIVE_PUBLISH=true")

        # Reserve before remote side effects. Reusing a content_id is blocked, even after an
        # uncertain network outcome, until an operator explicitly reconciles the ledger.
        self.ledger.reserve(manifest.content_id, manifest.media_type.value)
        self.audit.write("publish_started", content_id=manifest.content_id, media_type=manifest.media_type.value,
                         item_count=len(manifest.items), reviewer=manifest.review.reviewer,
                         source_render_sha256=manifest.source_render_sha256)
        remote_side_effect_started = False
        try:
            self.client.publish_quota_available()
            child_ids: list[str] = []
            if manifest.media_type == MediaType.CAROUSEL:
                for item in manifest.items:
                    remote_side_effect_started = True
                    child = self.client.create_carousel_item(item)
                    child_ids.append(child)
                    self.ledger.update(manifest.content_id, "CHILD_CONTAINER_CREATED", container_id=child)
                    self.audit.write("carousel_child_created", content_id=manifest.content_id, child_container_id=child)
                    self.client.wait_until_ready(child)
                remote_side_effect_started = True
                container_id = self.client.create_carousel_container(child_ids, manifest.caption)
            else:
                remote_side_effect_started = True
                container_id = self.client.create_single_container(
                    manifest.items[0], manifest.media_type, manifest.caption, manifest.share_to_feed
                )
            self.ledger.update(manifest.content_id, "CONTAINER_CREATED", container_id=container_id)
            self.audit.write("container_created", content_id=manifest.content_id, container_id=container_id)
            self.client.wait_until_ready(container_id)
            self.ledger.update(manifest.content_id, "READY", container_id=container_id)
            self.audit.write("container_ready", content_id=manifest.content_id, container_id=container_id)
            # This POST is non-idempotent. No automatic retry is ever attempted.
            remote_side_effect_started = True
            media_id = self.client.publish_container(container_id)
            self.ledger.update(manifest.content_id, "PUBLISHED", container_id=container_id, media_id=media_id)
            result = PublishResult(
                content_id=manifest.content_id,
                media_type=manifest.media_type,
                container_id=container_id,
                media_id=media_id,
                child_container_ids=child_ids,
            )
            self.audit.write("publish_succeeded", content_id=manifest.content_id, media_type=manifest.media_type.value,
                             container_id=container_id, media_id=media_id, child_container_count=len(child_ids))
            return result
        except Exception as exc:
            state = "NEEDS_REVIEW" if remote_side_effect_started else "FAILED_BEFORE_POST"
            self.ledger.update(manifest.content_id, state, detail=type(exc).__name__)
            self.audit.write("publish_interrupted", content_id=manifest.content_id, state=state,
                             error_type=type(exc).__name__)
            raise
