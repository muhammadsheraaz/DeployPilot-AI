
from fastapi import FastAPI

from app.api.v1.deployments import router as deployment_router

app = FastAPI(
    title="DeployPilot AI",
    description="AI-Powered Platform Engineering Platform",
    version="0.1.0"
)


app.include_router(
    deployment_router,
    prefix="/api/v1"
)


@app.get("/")
def root():
    return {
        "message": "Welcome to DeployPilot AI",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "DeployPilot AI Backend"
    }

