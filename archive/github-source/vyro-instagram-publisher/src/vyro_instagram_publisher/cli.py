from __future__ import annotations

import json
from pathlib import Path

import typer
from dotenv import load_dotenv
from rich import print

from . import __version__
from .adapters import manifest_from_render_output
from .config import PublisherConfig
from .errors import VyroPublisherError
from .models import MediaItem, MediaType, PublishManifest, ReviewDeclaration
from .workflow import PublishingWorkflow

app = typer.Typer(no_args_is_help=True, help="VYRO Instagram Publisher — operator-only Meta publishing")


@app.callback()
def setup() -> None:
    load_dotenv()


def _config() -> PublisherConfig:
    return PublisherConfig.from_env()


def _manifest(path: Path) -> PublishManifest:
    try:
        return PublishManifest.model_validate_json(path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise typer.BadParameter(f"Manifest tidak valid: {exc}") from exc


@app.command("version")
def version() -> None:
    print({"component": "vyro-instagram-publisher", "version": __version__})


@app.command("check-config")
def check_config() -> None:
    config = _config()
    print({
        "account_id": config.user_id,
        "graph_host": config.graph_host,
        "api_version": config.api_version,
        "token_configured": bool(config.access_token),
        "live_publish_enabled": config.live_publish_enabled,
        "media_dns_validation": config.validate_media_dns,
        "media_host_allowlist_enabled": bool(config.allowed_media_hosts),
        "token": "[REDACTED]",
    })


@app.command("doctor")
def doctor() -> None:
    config = _config()
    from .client import InstagramClient
    try:
        client = InstagramClient(config)
        account = client.get_account()
        quota = client.get_publishing_limit()
    except Exception as exc:
        raise typer.BadParameter(str(exc)) from exc
    print({"status": "connected", "account": account, "publishing_quota": quota,
           "live_publish_enabled": config.live_publish_enabled})


@app.command("publishing-limit")
def publishing_limit() -> None:
    from .client import InstagramClient
    try:
        print(InstagramClient(_config()).get_publishing_limit())
    except Exception as exc:
        raise typer.BadParameter(str(exc)) from exc


@app.command("validate-manifest")
def validate_manifest(
    path: Path = typer.Argument(..., exists=True, readable=True, dir_okay=False),
    skip_dns_check: bool = typer.Option(False, "--skip-dns-check", help="Skip live DNS resolution; URL format checks still run."),
) -> None:
    manifest = _manifest(path)
    workflow = PublishingWorkflow(_config())
    workflow.validate(manifest, resolve_dns=not skip_dns_check)
    print({"valid": True, "content_id": manifest.content_id, "media_type": manifest.media_type.value,
           "item_count": len(manifest.items), "review_approved": manifest.review.approved})


@app.command("publish")
def publish(
    path: Path = typer.Argument(..., exists=True, readable=True, dir_okay=False),
    dry_run: bool = typer.Option(False, "--dry-run"),
    human_approved: bool = typer.Option(False, "--human-approved", help="Manual content and rights review completed."),
    confirm_live: bool = typer.Option(False, "--confirm-live", help="Explicit operator confirmation for live publication."),
) -> None:
    manifest = _manifest(path)
    config = _config()
    workflow = PublishingWorkflow(config)
    if dry_run:
        workflow.validate(manifest, resolve_dns=False)
        print({"mode": "DRY_RUN", "content_id": manifest.content_id,
               "media_type": manifest.media_type.value, "items": len(manifest.items), "published": False})
        return
    try:
        result = workflow.publish(manifest, human_approved=human_approved, confirm_live=confirm_live)
    except (VyroPublisherError, TimeoutError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    print(result.model_dump(mode="json"))


@app.command("insights")
def insights(
    media_id: str,
    metrics: str = typer.Option(..., "--metrics", help="Comma-separated metric names supported by current Meta docs."),
) -> None:
    from .client import InstagramClient
    names = [item.strip() for item in metrics.split(",") if item.strip()]
    try:
        print(InstagramClient(_config()).media_insights(media_id, names))
    except Exception as exc:
        raise typer.BadParameter(str(exc)) from exc


@app.command("publish-reel")
def publish_reel_compat(
    video_url: str = typer.Option(..., "--video-url"),
    caption: str = typer.Option(..., "--caption"),
    dry_run: bool = typer.Option(False, "--dry-run"),
    confirm_live: bool = typer.Option(False, "--confirm-live"),
    human_approved: bool = typer.Option(False, "--human-approved"),
    reviewer: str = typer.Option("CLI operator", "--reviewer"),
    rights_confirmed: bool = typer.Option(False, "--rights-confirmed"),
    disclosure_reviewed: bool = typer.Option(False, "--disclosure-reviewed"),
) -> None:
    """Compatibility command; new integrations should use publish MANIFEST.json."""
    from datetime import datetime, timezone
    manifest = PublishManifest(
        content_id=f"cli-reel-{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S%f')}",
        title="CLI Reel publication",
        media_type=MediaType.REELS,
        caption=caption,
        items=[MediaItem(kind="VIDEO", url=video_url)],
        review=ReviewDeclaration(
            approved=rights_confirmed and disclosure_reviewed,
            rights_confirmed=rights_confirmed,
            disclosure_reviewed=disclosure_reviewed,
            reviewer=reviewer if rights_confirmed and disclosure_reviewed else None,
            approved_at=datetime.now(timezone.utc).isoformat() if rights_confirmed and disclosure_reviewed else None,
        ),
    )
    if dry_run:
        PublishingWorkflow(_config()).validate(manifest, resolve_dns=False)
        print({"mode": "DRY_RUN", "content_id": manifest.content_id, "published": False})
        return
    try:
        result = PublishingWorkflow(_config()).publish(
            manifest, human_approved=human_approved, confirm_live=confirm_live
        )
    except (VyroPublisherError, TimeoutError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    print(result.model_dump(mode="json"))


@app.command("job-status")
def job_status(content_id: str) -> None:
    from .job_ledger import JobLedger
    state = JobLedger(_config().ledger_path).get(content_id)
    if state is None:
        raise typer.BadParameter(f"Tidak ada job dengan content_id {content_id!r}")
    print(state)


@app.command("job-release-failed")
def job_release_failed(
    content_id: str,
    confirm: bool = typer.Option(False, "--confirm", help="Confirm that no remote POST was started."),
) -> None:
    from .job_ledger import JobLedger
    if not confirm:
        raise typer.BadParameter("Tambahkan --confirm setelah memeriksa job-status dan audit log.")
    released = JobLedger(_config().ledger_path).release_pre_post_failure(content_id)
    if not released:
        raise typer.BadParameter("Job tidak ditemukan atau bukan FAILED_BEFORE_POST; NEEDS_REVIEW tidak boleh dihapus otomatis.")
    print({"content_id": content_id, "released": True, "reason": "FAILED_BEFORE_POST"})


@app.command("manifest-from-render")
def manifest_from_render(
    path: Path = typer.Argument(..., exists=True, readable=True, dir_okay=False),
    media_url: str = typer.Option(..., "--media-url", help="Public HTTPS URL of the uploaded MP4; never a local path."),
    title: str | None = typer.Option(None, "--title"),
    media_type: str = typer.Option("REELS", "--media-type", help="REELS or VIDEO."),
    share_to_feed: bool = typer.Option(True, "--share-to-feed/--reels-only"),
    output: Path = typer.Option(Path("publish-manifest.json"), "--output"),
) -> None:
    from .models import MediaType
    try:
        render_data = json.loads(path.read_text(encoding="utf-8"))
        manifest = manifest_from_render_output(
            render_data, media_url=media_url, title=title,
            media_type=MediaType(media_type.upper()), share_to_feed=share_to_feed,
        )
    except Exception as exc:
        raise typer.BadParameter(f"Tidak dapat membuat publisher manifest: {exc}") from exc
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(manifest.model_dump_json(indent=2), encoding="utf-8")
    print({"created": str(output), "content_id": manifest.content_id,
           "review_approved": False, "next_step": "review manifest and approve rights/disclosure before live publish"})
