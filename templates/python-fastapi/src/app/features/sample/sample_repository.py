from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.features.sample.sample_models import Sample


class SampleRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session: AsyncSession = session

    async def get_sample(self, sample_id: UUID) -> Sample | None:
        result = await self.session.execute(select(Sample).where(Sample.id == sample_id))
        return result.scalar_one_or_none()
