from __future__ import annotations

import sqlite3
from datetime import datetime, timezone
from pathlib import Path


class DuplicateContentError(RuntimeError):
    """A content ID has already entered the publication workflow."""


class JobLedger:
    """Small local SQLite ledger that prevents accidental duplicate publish attempts."""

    def __init__(self, path: str | Path):
        self.path = Path(path).expanduser()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self._connect() as db:
            db.execute("""
                CREATE TABLE IF NOT EXISTS publish_jobs (
                    content_id TEXT PRIMARY KEY,
                    media_type TEXT NOT NULL,
                    state TEXT NOT NULL,
                    remote_container_id TEXT,
                    remote_media_id TEXT,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL,
                    detail TEXT
                )
            """)

    def _connect(self):
        db = sqlite3.connect(self.path, timeout=10)
        db.execute("PRAGMA journal_mode=WAL")
        db.execute("PRAGMA synchronous=FULL")
        return db

    @staticmethod
    def _now() -> str:
        return datetime.now(timezone.utc).isoformat()

    def reserve(self, content_id: str, media_type: str) -> None:
        now = self._now()
        try:
            with self._connect() as db:
                db.execute(
                    "INSERT INTO publish_jobs(content_id,media_type,state,created_at,updated_at) VALUES(?,?,?,?,?)",
                    (content_id, media_type, "RESERVED", now, now),
                )
        except sqlite3.IntegrityError as exc:
            raise DuplicateContentError(
                f"content_id {content_id!r} sudah pernah masuk workflow. Periksa ledger dan Instagram sebelum tindakan manual."
            ) from exc

    def update(self, content_id: str, state: str, *, container_id: str | None = None,
               media_id: str | None = None, detail: str | None = None) -> None:
        with self._connect() as db:
            db.execute(
                """UPDATE publish_jobs SET state=?, remote_container_id=COALESCE(?,remote_container_id),
                   remote_media_id=COALESCE(?,remote_media_id), updated_at=?, detail=? WHERE content_id=?""",
                (state, container_id, media_id, self._now(), detail, content_id),
            )

    def get(self, content_id: str) -> dict | None:
        with self._connect() as db:
            row = db.execute(
                "SELECT content_id,media_type,state,remote_container_id,remote_media_id,created_at,updated_at,detail "
                "FROM publish_jobs WHERE content_id=?", (content_id,),
            ).fetchone()
        if not row:
            return None
        keys = ("content_id", "media_type", "state", "remote_container_id", "remote_media_id", "created_at", "updated_at", "detail")
        return dict(zip(keys, row, strict=True))

    def release_pre_post_failure(self, content_id: str) -> bool:
        """Release a job only when no non-idempotent remote POST was started."""
        with self._connect() as db:
            cursor = db.execute(
                "DELETE FROM publish_jobs WHERE content_id=? AND state='FAILED_BEFORE_POST'",
                (content_id,),
            )
            return cursor.rowcount == 1
