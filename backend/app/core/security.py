from datetime import datetime, timedelta, timezone

import jwt
from pwdlib import PasswordHash

from app.core.config import settings


password_hash = PasswordHash.recommended()

ALGORITHM = "HS256"
COOKIE_NAME = "farme_access_token"


def hash_password(password: str) -> str:
    return password_hash.hash(password)


def verify_password(password: str, hashed_password: str) -> bool:
    return password_hash.verify(password, hashed_password)


def create_access_token(
    user_id: int,
    token_version: int = 0,
    expires_delta: timedelta | None = None
) -> str:
    expires_at = datetime.now(timezone.utc) + (
        expires_delta
        or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    payload = {
        "sub": str(user_id),
        "ver": token_version,
        "exp": expires_at
    }

    return jwt.encode(
        payload,
        settings.SECRET_KEY,
        algorithm=ALGORITHM
    )


def decode_access_token(token: str):
    return jwt.decode(
        token,
        settings.SECRET_KEY,
        algorithms=[ALGORITHM]
    )


def remaining_token_seconds(token: str) -> int:
    """Seconds left before this (already verified) token expires."""
    try:
        payload = decode_access_token(token)
        left = int(payload["exp"] - datetime.now(timezone.utc).timestamp())
    except Exception:
        left = settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60

    return max(left, 60)


def set_auth_cookie(response, token: str, max_age: int | None = None):
    options = {
        "key": COOKIE_NAME,
        "value": token,
        "httponly": True,
        "secure": settings.COOKIE_SECURE,
        "samesite": settings.COOKIE_SAMESITE,
        "path": "/",
    }

    if max_age is not None:
        options["max_age"] = max_age

    response.set_cookie(**options)
