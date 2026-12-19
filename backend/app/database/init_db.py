from app.database.connection import engine, Base
from app.models.deployment import Deployment


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()
    print("Database tables created successfully!")
