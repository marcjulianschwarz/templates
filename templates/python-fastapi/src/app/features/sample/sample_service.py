from uuid import UUID

from sqlalchemy.ext.asyncio.session import AsyncSession

from app.features.sample.sample_models import Sample
from app.features.sample.sample_repository import SampleRepository


class SampleService:
    def __init__(self, repo: SampleRepository) -> None:
        self.repo: SampleRepository = repo

    async def get_sample(self, sample_id: UUID) -> Sample | None:
        return await self.repo.get_sample(sample_id)


def create_sample_service(session: AsyncSession):
    return SampleService(repo=SampleRepository(session=session))
