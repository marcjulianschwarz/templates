from typing import Annotated
from uuid import uuid4

from fastapi.params import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.auth.auth_context import AuthContext

bearer_scheme = HTTPBearer()


def authenticate_user(credentials: Annotated[HTTPAuthorizationCredentials, Depends(bearer_scheme)]) -> AuthContext:
    token = credentials.credentials
    # token_info = decode_token()
    # return AuthContext()

    return AuthContext(token=token, user_id=uuid4())


AuthenticatedUser = Annotated[AuthContext, Depends(authenticate_user)]
# AuthenticatedAdminUser = Annotated[AuthContext, Depends(authenticate_admin_user)]
