from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import settings

# Create SQLAlchemy connection engine
engine = create_engine(
    settings.DATABASE_URL,
    # pool_pre_ping checks the connection health before executing commands
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Reusable database session generator dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
