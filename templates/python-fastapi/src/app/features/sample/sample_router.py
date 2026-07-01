from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from starlette.status import HTTP_404_NOT_FOUND

from app.auth.auth import AuthenticatedUser
from app.database.session import get_session
from app.features.sample.sample_adapter import sample_model_to_schema
from app.features.sample.sample_schemas import SampleGetResponse
from app.features.sample.sample_service import SampleService, create_sample_service

router = APIRouter(prefix="/sample", tags=["sample"])


def get_sample_service(session: Annotated[AsyncSession, Depends(get_session)]):
    return create_sample_service(session=session)


SampleServiceDependency = Annotated[SampleService, Depends(get_sample_service)]


@router.get("/{sample_id}/", response_model=SampleGetResponse)
async def get_sample(sample_id: UUID, auth_context: AuthenticatedUser, sample_service: SampleServiceDependency):
    _ = auth_context
    sample = await sample_service.get_sample(sample_id=sample_id)
    if not sample:
        raise HTTPException(HTTP_404_NOT_FOUND)
    return sample_model_to_schema(sample=sample)
