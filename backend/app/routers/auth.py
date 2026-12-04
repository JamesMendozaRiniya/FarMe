from datetime import timedelta

import jwt
from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.dependencies import get_current_user
from app.core.limiter import (
    FORGOT_PASSWORD_LIMIT,
    LOGIN_LIMIT,
    REGISTER_LIMIT,
    RESET_PASSWORD_LIMIT,
    limiter
)
from app.core.security import (
    COOKIE_NAME,
    create_access_token,
    decode_access_token,
    set_auth_cookie
)
from app.db.database import get_db
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    RegisterRequest,
    ResetPasswordRequest,
    UserResponse
)
from app.repositories import user_repository
from app.services import auth_service
from app.services.auth_service import (
    authenticate_user,
    register_user
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
@limiter.limit(REGISTER_LIMIT)
def register(
    request: Request,
    data: RegisterRequest,
    db: Session = Depends(get_db)
):
    try:
        user = register_user(db, data)
        return user

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(error)
        )


@router.post(
    "/login",
    response_model=UserResponse
)
@limiter.limit(LOGIN_LIMIT)
def login(
    request: Request,
    data: LoginRequest,
    response: Response,
    db: Session = Depends(get_db)
):
    try:
        user = authenticate_user(db, data.login, data.password)
    except ValueError as error:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(error))

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username/email or password."
        )

    if data.remember:
        lifetime = timedelta(days=settings.REMEMBER_ME_EXPIRE_DAYS)
        token = create_access_token(user.id, user.token_version or 0, lifetime)
        set_auth_cookie(
            response,
            token,
            max_age=int(lifetime.total_seconds())
        )
    else:
        token = create_access_token(user.id, user.token_version or 0)
        set_auth_cookie(response, token)

    return user


@router.get(
    "/me",
    response_model=UserResponse
)
def get_me(
    current_user=Depends(get_current_user)
):
    return current_user


@router.post("/logout")
def logout(
    request: Request,
    response: Response,
    db: Session = Depends(get_db)
):
    token = request.cookies.get(COOKIE_NAME)

    if token:
        try:
            payload = decode_access_token(token)
            user = user_repository.get_user_by_id(db, int(payload["sub"]))

            if user and payload.get("ver", 0) == (user.token_version or 0):
                user_repository.bump_token_version(db, user)

        except (jwt.InvalidTokenError, KeyError, TypeError, ValueError):
            pass

    response.delete_cookie(
        key=COOKIE_NAME,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite=settings.COOKIE_SAMESITE,
        path="/"
    )

    return {
        "message": "Successfully logged out."
    }

@router.post("/forgot-password")
@limiter.limit(FORGOT_PASSWORD_LIMIT)
def forgot_password(
    request: Request,
    data: ForgotPasswordRequest,
    db: Session = Depends(get_db)
):
    auth_service.request_password_reset(db, data.email)

    return {
        "message": "If an account with that email exists, a password reset link has been sent."
    }


@router.post("/reset-password")
@limiter.limit(RESET_PASSWORD_LIMIT)
def reset_password(
    request: Request,
    data: ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    success = auth_service.reset_user_password(
        db,
        data.token,
        data.new_password
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired password reset link."
        )

    return {
        "message": "Your password has been successfully reset."
    }

@router.get("/verify-email")
def verify_email(token: str, db: Session = Depends(get_db)):
    if not token or len(token) > 255:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid verification link.")
    if not auth_service.verify_user_email(db, token):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="This verification link is invalid, expired, or already used.")
    return {"message": "Your email has been verified. You can now log in."}


@router.post("/resend-verification")
@limiter.limit("3/hour")
def resend_verification(request: Request, data: ForgotPasswordRequest, db: Session = Depends(get_db)):
    user = user_repository.get_user_by_email(db, str(data.email))
    if user and user.is_active and not user.is_email_verified:
        auth_service.issue_email_verification(db, user)
    return {"message": "If an unverified account exists for that email, a verification link has been sent."}
