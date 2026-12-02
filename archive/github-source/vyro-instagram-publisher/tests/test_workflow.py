import pytest

from vyro_instagram_publisher.errors import ApprovalRequired
from vyro_instagram_publisher.job_ledger import DuplicateContentError
from vyro_instagram_publisher.models import PublishManifest
from vyro_instagram_publisher.workflow import PublishingWorkflow


class FakeClient:
    def __init__(self):
        self.events = []
    def publish_quota_available(self):
        self.events.append("quota")
        return {"quota_usage": 0, "quota_total": 100}
    def create_carousel_item(self, item):
        self.events.append(f"child:{item.kind.value}")
        return f"child-{len([x for x in self.events if x.startswith('child:')])}"
    def create_carousel_container(self, children, caption):
        self.events.append("parent")
        assert len(children) == 2
        return "container-parent"
    def create_single_container(self, item, media_type, caption, share_to_feed):
        self.events.append(f"single:{media_type.value}")
        return "container-single"
    def wait_until_ready(self, container_id):
        self.events.append(f"ready:{container_id}")
        return {"status_code": "FINISHED"}
    def publish_container(self, container_id):
        self.events.append(f"publish:{container_id}")
        return "media-001"


def approved_reel():
    return PublishManifest.model_validate({
        "content_id": "vyro-workflow-001", "title": "VYRO Reel", "media_type": "REELS",
        "caption": "Caption", "items": [{"kind": "VIDEO", "url": "https://cdn.example.com/a.mp4"}],
        "review": {"approved": True, "rights_confirmed": True, "disclosure_reviewed": True,
                   "reviewer": "Operator", "approved_at": "2026-11-24T08:00:00Z"},
    })


def test_publish_reel_requires_separate_cli_confirmation(config):
    workflow = PublishingWorkflow(config, FakeClient())
    with pytest.raises(ApprovalRequired):
        workflow.publish(approved_reel(), human_approved=True, confirm_live=False)


def test_publish_reel_success_and_ledger(config):
    fake = FakeClient()
    workflow = PublishingWorkflow(config, fake)
    result = workflow.publish(approved_reel(), human_approved=True, confirm_live=True)
    assert result.media_id == "media-001"
    assert fake.events == ["quota", "single:REELS", "ready:container-single", "publish:container-single"]
    assert workflow.ledger.get("vyro-workflow-001")["state"] == "PUBLISHED"
    with pytest.raises(DuplicateContentError):
        workflow.publish(approved_reel(), human_approved=True, confirm_live=True)


def test_publish_carousel_waits_for_children_before_parent(config):
    body = {
        "content_id": "vyro-carousel-run-01", "title": "Carousel", "media_type": "CAROUSEL",
        "caption": "Mixed", "items": [
            {"kind": "IMAGE", "url": "https://cdn.example.com/one.jpg"},
            {"kind": "VIDEO", "url": "https://cdn.example.com/two.mp4"},
        ],
        "review": {"approved": True, "rights_confirmed": True, "disclosure_reviewed": True, "reviewer": "Operator"},
    }
    fake = FakeClient()
    workflow = PublishingWorkflow(config, fake)
    result = workflow.publish(PublishManifest.model_validate(body), human_approved=True, confirm_live=True)
    assert result.child_container_ids == ["child-1", "child-2"]
    assert fake.events.index("ready:child-1") < fake.events.index("parent")
    assert fake.events.index("ready:child-2") < fake.events.index("parent")


def test_failure_after_container_marks_needs_review(config):
    class UncertainClient(FakeClient):
        def publish_container(self, container_id):
            raise TimeoutError("simulated ambiguous completion")
    workflow = PublishingWorkflow(config, UncertainClient())
    with pytest.raises(TimeoutError):
        workflow.publish(approved_reel(), human_approved=True, confirm_live=True)
    assert workflow.ledger.get("vyro-workflow-001")["state"] == "NEEDS_REVIEW"


def test_only_pre_post_failures_can_be_released(config):
    from vyro_instagram_publisher.job_ledger import JobLedger
    ledger = JobLedger(config.ledger_path)
    ledger.reserve("vyro-failed-pre-001", "REELS")
    ledger.update("vyro-failed-pre-001", "FAILED_BEFORE_POST")
    assert ledger.release_pre_post_failure("vyro-failed-pre-001") is True
    ledger.reserve("vyro-needs-review-001", "REELS")
    ledger.update("vyro-needs-review-001", "NEEDS_REVIEW")
    assert ledger.release_pre_post_failure("vyro-needs-review-001") is False
