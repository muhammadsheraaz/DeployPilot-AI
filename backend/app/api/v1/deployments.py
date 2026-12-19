
from fastapi import APIRouter, status

from app.schemas.deployment import DeploymentRequest

router = APIRouter(
    prefix="/deployments",
    tags=["Deployments"]
)


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_deployment(request: DeploymentRequest):

    return {
        "message": "Deployment request received successfully",
        "status": "pending",
        "deployment": request.dict()
    }

