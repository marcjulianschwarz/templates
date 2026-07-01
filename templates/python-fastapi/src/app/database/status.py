from typing import cast

from pydantic import BaseModel
from sqlalchemy import QueuePool


class DBPoolStatus(BaseModel):
    pool_size: int
    max_overflow: int
    checked_in: int
    checked_out: int
    overflow: int


def get_db_pool_status_value():
    from app.database.session import engine

    pool = cast(QueuePool, engine.pool)
    return DBPoolStatus(
        pool_size=pool.size(),
        max_overflow=pool._max_overflow,  # pyright: ignore[reportPrivateUsage]
        checked_in=pool.checkedin(),
        checked_out=pool.checkedout(),
        overflow=pool.overflow(),
    )
