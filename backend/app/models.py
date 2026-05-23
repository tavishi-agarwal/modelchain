import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from .db import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    models = relationship("AIModel", back_populates="owner", cascade="all, delete-orphan")

class AIModel(Base):
    __tablename__ = "models"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    slug = Column(String, unique=True, index=True, nullable=False)
    description = Column(Text, nullable=False)
    markdown_readme = Column(Text, nullable=True) # Full model card info
    category = Column(String, index=True, nullable=False) # e.g. "nlp", "computer-vision", "audio"
    task = Column(String, nullable=False) # e.g. "Sentiment Analysis", "Image Classification"
    params_count = Column(String, nullable=True) # e.g. "125M", "7B"
    downloads = Column(Integer, default=0)
    rating = Column(Float, default=5.0)
    status = Column(String, default="active") # "active", "inactive"
    
    # Metadata and user relations
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    owner = relationship("User", back_populates="models")
    inference_logs = relationship("InferenceLog", back_populates="model", cascade="all, delete-orphan")

class InferenceLog(Base):
    __tablename__ = "inference_logs"

    id = Column(Integer, primary_key=True, index=True)
    model_id = Column(Integer, ForeignKey("models.id", ondelete="CASCADE"), nullable=False)
    input_data = Column(Text, nullable=False)
    output_data = Column(Text, nullable=False)
    latency_ms = Column(Float, nullable=False)
    status = Column(String, default="success") # "success", "error"
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    model = relationship("AIModel", back_populates="inference_logs")
