from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.connection import Base


class Deployment(Base):
    __tablename__ = "deployments"

    id = Column(Integer, primary_key=True, index=True)

    project_name = Column(String(50), nullable=False)
    application_type = Column(String(50), nullable=False)
    deployment_target = Column(String(50), nullable=False)

    application_port = Column(Integer, nullable=False)
    requirements = Column(String(1000), nullable=False)

    status = Column(String(20), default="pending")

    created_at = Column(DateTime(timezone=True), server_default=func.now())
