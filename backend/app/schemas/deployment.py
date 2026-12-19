
from pydantic import BaseModel, Field


class DeploymentRequest(BaseModel):
    project_name: str = Field(
        min_length=3,
        max_length=50
    )

    application_type: str

    deployment_target: str

    application_port: int = Field(
        gt=0,
        le=65535
    )

    requirements: str = Field(
        min_length=5,
        max_length=1000
    )
class DeploymentStatusUpdate(BaseModel):
    status: str
