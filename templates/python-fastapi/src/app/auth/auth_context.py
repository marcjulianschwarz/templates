from dataclasses import dataclass
from uuid import UUID


@dataclass
class AuthContext:
    token: str
    user_id: UUID
