from pydantic import BaseModel


class SampleGetRequest(BaseModel):
    pass


class SampleGetResponse(BaseModel):
    text: str
