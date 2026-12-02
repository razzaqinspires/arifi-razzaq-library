from __future__ import annotations

import ipaddress
import re
import socket
from enum import StrEnum
from typing import Literal
from urllib.parse import urlsplit

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class MediaType(StrEnum):
    IMAGE = "IMAGE"
    VIDEO = "VIDEO"
    REELS = "REELS"
    CAROUSEL = "CAROUSEL"


class ItemType(StrEnum):
    IMAGE = "IMAGE"
    VIDEO = "VIDEO"


def validate_public_media_url(
    value: str,
    *,
    allowed_hosts: tuple[str, ...] = (),
    resolve_dns: bool = False,
) -> str:
    parsed = urlsplit(value)
    if (
        parsed.scheme != "https"
        or not parsed.hostname
        or parsed.username
        or parsed.password
        or parsed.fragment
    ):
        raise ValueError("Media URL harus HTTPS publik tanpa kredensial atau fragment")
    if parsed.port not in (None, 443):
        raise ValueError("Media URL harus menggunakan port HTTPS standar (443)")

    host = parsed.hostname.lower().rstrip(".")
    if host == "localhost" or host.endswith((".localhost", ".local", ".internal", ".test")):
        raise ValueError("Host lokal/internal tidak diizinkan")
    if allowed_hosts and not any(host == item or host.endswith("." + item) for item in allowed_hosts):
        raise ValueError("Host media tidak termasuk MEDIA_ALLOWED_HOSTS")

    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        address = None
    if address and not address.is_global:
        raise ValueError("Alamat IP media harus merupakan IP publik")

    if resolve_dns and address is None:
        try:
            answers = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
        except OSError as exc:
            raise ValueError("DNS media tidak dapat diverifikasi") from exc
        resolved = {ipaddress.ip_address(row[4][0]) for row in answers}
        if not resolved or any(not item.is_global for item in resolved):
            raise ValueError("DNS media mengarah ke alamat non-publik")
    return value


class MediaItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    kind: ItemType
    url: str = Field(min_length=12, max_length=2048)
    alt_text: str | None = Field(default=None, max_length=1000)

    @field_validator("url")
    @classmethod
    def check_url_shape(cls, value: str) -> str:
        return validate_public_media_url(value)

    @model_validator(mode="after")
    def check_alt_text(self) -> "MediaItem":
        if self.kind == ItemType.VIDEO and self.alt_text:
            raise ValueError("alt_text hanya dapat digunakan untuk item gambar")
        return self


class ReviewDeclaration(BaseModel):
    model_config = ConfigDict(extra="forbid")

    approved: bool = False
    rights_confirmed: bool = False
    disclosure_reviewed: bool = False
    reviewer: str | None = Field(default=None, min_length=2, max_length=80)
    approved_at: str | None = Field(default=None, max_length=40)
    notes: str | None = Field(default=None, max_length=500)

    @model_validator(mode="after")
    def approved_requires_evidence(self) -> "ReviewDeclaration":
        if self.approved and not (self.rights_confirmed and self.disclosure_reviewed):
            raise ValueError("Approval memerlukan rights_confirmed dan disclosure_reviewed")
        if self.approved and not self.reviewer:
            raise ValueError("Reviewer wajib dicatat ketika approval diberikan")
        return self


class PublishManifest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    schema_version: Literal["1.0"] = "1.0"
    content_id: str = Field(min_length=4, max_length=80)
    title: str = Field(min_length=2, max_length=160)
    media_type: MediaType
    caption: str = Field(default="", max_length=2200)
    source_render_sha256: str | None = Field(default=None, pattern=r"^[a-f0-9]{64}$")
    share_to_feed: bool = True
    items: list[MediaItem] = Field(min_length=1, max_length=10)
    review: ReviewDeclaration = Field(default_factory=ReviewDeclaration)

    @field_validator("content_id")
    @classmethod
    def validate_content_id(cls, value: str) -> str:
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{2,79}", value) or ".." in value:
            raise ValueError("content_id tidak valid")
        return value

    @model_validator(mode="after")
    def validate_media_shape(self) -> "PublishManifest":
        if self.media_type == MediaType.IMAGE:
            if len(self.items) != 1 or self.items[0].kind != ItemType.IMAGE:
                raise ValueError("IMAGE harus berisi tepat satu item IMAGE")
        elif self.media_type in {MediaType.VIDEO, MediaType.REELS}:
            if len(self.items) != 1 or self.items[0].kind != ItemType.VIDEO:
                raise ValueError(f"{self.media_type.value} harus berisi tepat satu item VIDEO")
        elif self.media_type == MediaType.CAROUSEL:
            if not 2 <= len(self.items) <= 10:
                raise ValueError("CAROUSEL harus berisi 2 sampai 10 item")
        return self

    def validate_runtime_hosts(self, allowed_hosts: tuple[str, ...], resolve_dns: bool) -> None:
        for item in self.items:
            validate_public_media_url(item.url, allowed_hosts=allowed_hosts, resolve_dns=resolve_dns)


class PublishResult(BaseModel):
    content_id: str
    media_type: MediaType
    container_id: str
    media_id: str
    status: Literal["PUBLISHED"] = "PUBLISHED"
    child_container_ids: list[str] = Field(default_factory=list)
