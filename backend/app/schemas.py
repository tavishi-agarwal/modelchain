from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
import datetime

# --- User Schemas ---
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# --- AIModel Schemas ---
class AIModelBase(BaseModel):
    name: str
    description: str
    markdown_readme: Optional[str] = None
    category: str
    task: str
    params_count: Optional[str] = "unknown"

class AIModelCreate(AIModelBase):
    pass

class AIModelResponse(AIModelBase):
    id: int
    slug: str
    downloads: int
    rating: float
    status: str
    user_id: int
    created_at: datetime.datetime
    owner: UserResponse

    class Config:
        from_attributes = True

# --- Inference Schemas ---
class InferenceRequest(BaseModel):
    input_text: str = Field(..., min_length=1, max_length=2000)

class InferenceResponse(BaseModel):
    label: str
    score: float
    latency_ms: float
    timestamp: datetime.datetime

    class Config:
        from_attributes = True

# --- Dashboard & Analytics Schemas ---
class MetricSparkline(BaseModel):
    labels: List[str]
    values: List[float]

class DashboardMetric(BaseModel):
    value: str
    change: str
    change_type: str # "positive", "negative", "neutral"
    sparkline: MetricSparkline

class DashboardAnalytics(BaseModel):
    total_inferences: DashboardMetric
    average_latency: DashboardMetric
    api_costs: DashboardMetric
    success_rate: DashboardMetric
