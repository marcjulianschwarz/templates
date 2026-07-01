from app.features.sample.sample_models import Sample
from app.features.sample.sample_schemas import SampleGetResponse


def sample_model_to_schema(sample: Sample) -> SampleGetResponse:
    return SampleGetResponse(text=sample.text)
