from sqlalchemy.ext.asyncio import AsyncSession

from app.features.sample.sample_repository import SampleRepository
from app.features.sample.sample_service import SampleService


def _make_service(session: AsyncSession) -> SampleService:
    return SampleService(repo=SampleRepository(session=session))


class TestSampleService:
    async def test_sample_service(self, db_session: AsyncSession):
        _service = _make_service(db_session)
        # do some test
        pass
