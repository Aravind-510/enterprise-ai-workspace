from fastapi import Depends, HTTPException, status

from app.auth.security import get_current_user


def require_roles(*allowed_roles):
    """
    RBAC dependency

    Example:
        Depends(require_roles("Admin"))
        Depends(require_roles("Admin", "HR"))
    """

    def role_checker(current_user=Depends(get_current_user)):

        user_role = current_user.get("role")

        if user_role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail={
                    "message": "Permission Denied"
                }
            )

        return current_user

    return role_checker