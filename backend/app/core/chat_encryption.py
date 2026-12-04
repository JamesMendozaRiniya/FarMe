import base64
import hashlib

from cryptography.fernet import Fernet, InvalidToken
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.chat import ChatMessage

_PREFIX = "fernet:"

def _fernet() -> Fernet:
    digest = hashlib.sha256(settings.SECRET_KEY.encode("utf-8")).digest()
    return Fernet(base64.urlsafe_b64encode(digest))


def encrypt_chat_content(content: str) -> str:
    if content.startswith(_PREFIX):
        return content
    token = _fernet().encrypt(content.encode("utf-8")).decode("ascii")
    return _PREFIX + token


def decrypt_chat_content(content: str) -> str:
    if not content.startswith(_PREFIX):
        return content
    try:
        return _fernet().decrypt(content[len(_PREFIX):].encode("ascii")).decode("utf-8")
    except (InvalidToken, UnicodeError) as exc:
        raise ValueError(
            "Could not decrypt AI chat history. Ensure SECRET_KEY has not changed."
        ) from exc


def encrypt_legacy_chat_messages(db: Session) -> None:
    messages = db.query(ChatMessage).filter(
        ~ChatMessage.content.startswith(_PREFIX)
    ).all()
    if not messages:
        return
    try:
        for message in messages:
            message.content = encrypt_chat_content(message.content)
        db.commit()
    except Exception:
        db.rollback()
        raise
