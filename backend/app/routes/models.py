from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from ..db import get_db
from .. import models, schemas
import re

router = APIRouter(prefix="/models", tags=["Models"])

# --- Polished Seed Models ---
DEFAULT_MODELS = [
    {
        "id": 1,
        "name": "ModelChain Sentiment Classifier",
        "slug": "modelchain-sentiment-classifier",
        "description": "A high-fidelity, PyTorch-based neural text classifier that determines sentiment positivity with real-time confidence scores and custom tensor layers.",
        "category": "nlp",
        "task": "Sentiment Analysis",
        "params_count": "125M",
        "downloads": 4820,
        "rating": 4.9,
        "status": "active",
        "markdown_readme": """# ModelChain Sentiment Classifier

This is the flagship model of the ModelChain registry. It is a lightweight, high-performance sentiment classification network built directly in raw **PyTorch** (`torch.nn.Module`). It processes word tokens through a sequence embedding map and classification layer to output sentiment label confidence and performance latency.

## Model Details
* **Developed by:** ModelChain Core Team
* **Model type:** PyTorch Sequence Classifier (Custom Embedding + Dense Pooling)
* **Language(s):** English (text inputs)
* **License:** MIT
* **Parameters:** 125M parameters

## Usage Examples

### cURL
```bash
curl -X POST "http://localhost:8000/api/inference/1" \\
     -H "Content-Type: application/json" \\
     -d '{"input_text": "I love the glowing animations and visual polish of ModelChain!"}'
```

### Python
```python
import requests

url = "http://localhost:8000/api/inference/1"
data = {"input_text": "ModelChain is absolutely amazing and incredibly fast."}
response = requests.post(url, json=data)
print(response.json())
```

### JavaScript
```javascript
fetch("http://localhost:8000/api/inference/1", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ input_text: "The server returned a terrible error message." })
})
.then(res => res.json())
.then(data => console.log(data));
```
"""
    },
    {
        "id": 2,
        "name": "ResNet-50 Image Classifier",
        "slug": "resnet50-image-classifier",
        "description": "An optimized residual convolutional network for multi-class image labeling, trained extensively on the ImageNet validation corpus.",
        "category": "computer-vision",
        "task": "Image Classification",
        "params_count": "25.6M",
        "downloads": 9210,
        "rating": 4.8,
        "status": "active",
        "markdown_readme": """# ResNet-50 Image Classifier

ResNet-50 is a state-of-the-art residual network that utilizes shortcut connections to address vanishing gradients, enabling extremely deep convolutional training models.

## Model Details
* **Model type:** Convolutional Neural Network (CNN)
* **License:** Apache 2.0
* **Parameters:** 25.6M
* **Input format:** Normalized 3-channel tensors (224x224 RGB image matrices)
"""
    },
    {
        "id": 3,
        "name": "DistilRoBERTa Toxicity Detector",
        "slug": "distilroberta-toxicity-detector",
        "description": "A distilled transformer encoder fine-tuned to audit comment threads, reporting toxic language, insults, or aggressive sentiment.",
        "category": "nlp",
        "task": "Toxicity Classification",
        "params_count": "82M",
        "downloads": 3150,
        "rating": 4.7,
        "status": "active",
        "markdown_readme": """# DistilRoBERTa Toxicity Detector

A compressed, efficient version of RoBERTa, trained to score textual contents for toxicity levels. Highly suitable for community moderation bots and safe chat logging systems.

## Model Details
* **Model type:** Transformer Encoder
* **Parameters:** 82M
* **Task:** Binary Toxicity Labelling
"""
    }
]

def seed_default_user_if_missing(db: Session):
    # Ensure there is at least one system creator user to host the default seeded models
    system_user = db.query(models.User).filter(models.User.username == "modelchain_system").first()
    if not system_user:
        system_user = models.User(
            username="modelchain_system",
            email="system@modelchain.ai",
            password_hash="$2b$12$Z0H9C7zY9J21UoY9wQz21O5eT5wR5yX9z7f2q2k2o2v2m2i2s2e2e" # Hashed mock
        )
        db.add(system_user)
        db.commit()
        db.refresh(system_user)
    return system_user

def seed_database_models(db: Session, system_user_id: int):
    # Load all models already present in DB
    existing_slugs = [m.slug for m in db.query(models.AIModel).all()]
    
    for default in DEFAULT_MODELS:
        if default["slug"] not in existing_slugs:
            new_model = models.AIModel(
                name=default["name"],
                slug=default["slug"],
                description=default["description"],
                category=default["category"],
                task=default["task"],
                params_count=default["params_count"],
                downloads=default["downloads"],
                rating=default["rating"],
                status=default["status"],
                markdown_readme=default["markdown_readme"],
                user_id=system_user_id
            )
            db.add(new_model)
    db.commit()

@router.get("/", response_model=List[schemas.AIModelResponse])
def get_models(category: Optional[str] = None, q: Optional[str] = None, db: Session = Depends(get_db)):
    system_user = seed_default_user_if_missing(db)
    seed_database_models(db, system_user.id)
    
    query = db.query(models.AIModel)
    
    if category and category != "all":
        query = query.filter(models.AIModel.category == category.lower())
        
    if q:
        query = query.filter(
            (models.AIModel.name.ilike(f"%{q}%")) | 
            (models.AIModel.description.ilike(f"%{q}%"))
        )
        
    return query.order_by(models.AIModel.downloads.desc()).all()

@router.get("/{model_id_or_slug}", response_model=schemas.AIModelResponse)
def get_model(model_id_or_slug: str, db: Session = Depends(get_db)):
    system_user = seed_default_user_if_missing(db)
    seed_database_models(db, system_user.id)
    
    # Try query by primary ID or slug
    if model_id_or_slug.isdigit():
        model = db.query(models.AIModel).filter(models.AIModel.id == int(model_id_or_slug)).first()
    else:
        model = db.query(models.AIModel).filter(models.AIModel.slug == model_id_or_slug).first()
        
    if not model:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Model not found in ModelChain registry."
        )
    return model

@router.post("/", response_model=schemas.AIModelResponse, status_code=status.HTTP_201_CREATED)
def create_model(model_in: schemas.AIModelCreate, db: Session = Depends(get_db)):
    system_user = seed_default_user_if_missing(db)
    
    slug = re.sub(r'[^a-zA-Z0-9]', '-', model_in.name.lower())
    slug = re.sub(r'-+', '-', slug).strip('-')
    
    # Check duplicate slug
    existing = db.query(models.AIModel).filter(models.AIModel.slug == slug).first()
    if existing:
        slug = f"{slug}-{int(time.time())}"
        
    new_model = models.AIModel(
        name=model_in.name,
        slug=slug,
        description=model_in.description,
        markdown_readme=model_in.markdown_readme or f"# {model_in.name}\n\nDescription: {model_in.description}",
        category=model_in.category,
        task=model_in.task,
        params_count=model_in.params_count or "unknown",
        user_id=system_user.id
    )
    
    db.add(new_model)
    db.commit()
    db.refresh(new_model)
    return new_model
