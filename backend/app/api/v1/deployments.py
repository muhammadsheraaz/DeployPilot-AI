
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.schemas.deployment import DeploymentRequest
from app.models.deployment import Deployment
from app.database.connection import get_db

from fastapi import APIRouter, Depends, status, HTTPException
from app.schemas.deployment import DeploymentRequest, DeploymentStatusUpdate

router = APIRouter(
    prefix="/deployments",
    tags=["Deployments"]
)


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_deployment(
    request: DeploymentRequest,
    db: Session = Depends(get_db)
):
    new_deployment = Deployment(
        project_name=request.project_name,
        application_type=request.application_type,
        deployment_target=request.deployment_target,
        application_port=request.application_port,
        requirements=request.requirements
    )

    db.add(new_deployment)
    db.commit()
    db.refresh(new_deployment)

    return {
        "message": "Deployment request saved successfully",
        "deployment": {
            "id": new_deployment.id,
            "project_name": new_deployment.project_name,
            "application_type": new_deployment.application_type,
            "deployment_target": new_deployment.deployment_target,
            "application_port": new_deployment.application_port,
            "requirements": new_deployment.requirements,
            "status": new_deployment.status,
            "created_at": new_deployment.created_at
        }
    }


@router.get("/")
def get_deployments(db: Session = Depends(get_db)):

    deployments = db.query(Deployment).order_by(
        Deployment.created_at.desc()
    ).all()

    return {
        "total": len(deployments),
        "deployments": [
            {
                "id": deployment.id,
                "project_name": deployment.project_name,
                "application_type": deployment.application_type,
                "deployment_target": deployment.deployment_target,
                "application_port": deployment.application_port,
                "requirements": deployment.requirements,
                "status": deployment.status,
                "created_at": deployment.created_at
            }
            for deployment in deployments
        ]
    }

@router.get("/{deployment_id}")
def get_deployment(
    deployment_id: int,
    db: Session = Depends(get_db)
):
    deployment = db.query(Deployment).filter(
        Deployment.id == deployment_id
    ).first()

    if not deployment:
        return {
            "message": "Deployment not found"
        }
    return deployment


@router.patch("/{deployment_id}/status")
def update_deployment_status(
    deployment_id: int,
    request: DeploymentStatusUpdate,
    db: Session = Depends(get_db)
):
    allowed_statuses = [
        "pending",
        "generating",
        "validating",
        "plan_ready",
        "deploying",
        "deployed",
        "failed",
        "cancelled"
    ]

    if request.status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid deployment status"
        )

    deployment = db.query(Deployment).filter(
        Deployment.id == deployment_id
    ).first()

    if not deployment:
        raise HTTPException(
            status_code=404,
            detail="Deployment not found"
        )

    deployment.status = request.status
    db.commit()
    db.refresh(deployment)

    return {
        "message": "Deployment status updated successfully",
        "deployment_id": deployment.id,
        "status": deployment.status
    }
