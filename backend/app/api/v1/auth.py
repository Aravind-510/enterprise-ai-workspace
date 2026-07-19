from fastapi import APIRouter
from pydantic import BaseModel

from app.services.auth_service import login

router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


# ==========================
# Request Models
# ==========================

class RegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class RefreshRequest(BaseModel):
    refresh_token: str


class ForgotPasswordRequest(BaseModel):
    email: str


class ResetPasswordRequest(BaseModel):
    password: str


# ==========================
# Dummy User
# ==========================

class User:

    def __init__(self, full_name: str, email: str):

        self.full_name = full_name

        self.email = email


# ==========================
# Register
# ==========================

@router.post("/register")
def register(user: RegisterRequest):

    return {
        "message": "User registered successfully",
        "user": {
            "full_name": user.full_name,
            "email": user.email
        }
    }


# ==========================
# Login
# ==========================

@router.post("/login")
def login_api(request: LoginRequest):

    user = User(
        full_name="John Doe",
        email=request.email
    )

    return login(user)


# ==========================
# Logout
# ==========================

@router.post("/logout")
def logout():

    return {
        "message": "Logged out successfully"
    }


# ==========================
# Refresh Token
# ==========================

@router.post("/refresh")
def refresh_token(request: RefreshRequest):

    return {
        "access_token": "new_access_token",
        "token_type": "Bearer"
    }


# ==========================
# Forgot Password
# ==========================

@router.post("/forgot-password")
def forgot_password(request: ForgotPasswordRequest):

    return {
        "message": f"Password reset link sent to {request.email}"
    }


# ==========================
# Reset Password
# ==========================

@router.post("/reset-password")
def reset_password(request: ResetPasswordRequest):

    return {
        "message": "Password reset successful"
    }


# ==========================
# Current User
# ==========================

@router.get("/me")
def current_user():

    return {
        "id": 1,
        "full_name": "John Doe",
        "email": "john@gmail.com",
        "role": "Admin"
    }