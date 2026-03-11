"""
Archa Expense Management API
FastAPI backend with SQLite database
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from pydantic import BaseModel
from typing import List, Optional

# Database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./expense.db"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# SQLAlchemy Models
class Category(Base):
    __tablename__ = "categories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    
    codes = relationship("ExpenseCode", back_populates="category")


class ExpenseCode(Base):
    __tablename__ = "expense_codes"
    
    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    code = Column(String, nullable=False)
    description = Column(String, nullable=True)
    
    category = relationship("Category", back_populates="codes")


# Create tables
Base.metadata.create_all(bind=engine)

# Pydantic Schemas
class ExpenseCodeCreate(BaseModel):
    code: str
    description: Optional[str] = None


class ExpenseCodeResponse(BaseModel):
    id: int
    category_id: int
    code: str
    description: Optional[str]
    
    class Config:
        from_attributes = True


class CategoryResponse(BaseModel):
    id: int
    name: str
    
    class Config:
        from_attributes = True


# FastAPI app
app = FastAPI(
    title="Archa Expense Management API",
    description="API for managing Expense Categories and Codes",
    version="1.0.0"
)

# CORS middleware for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Seed data function
def seed_database(db: Session):
    """Seed the database with initial categories if empty"""
    if db.query(Category).count() == 0:
        categories = [
            Category(name="Travel"),
            Category(name="Office Supplies"),
            Category(name="Software & Subscriptions"),
            Category(name="Marketing"),
            Category(name="Utilities"),
        ]
        db.add_all(categories)
        db.commit()
        
        # Add some sample expense codes
        sample_codes = [
            ExpenseCode(category_id=1, code="TRV-001", description="Domestic flights"),
            ExpenseCode(category_id=1, code="TRV-002", description="Hotel accommodation"),
            ExpenseCode(category_id=2, code="OFF-001", description="Stationery"),
            ExpenseCode(category_id=3, code="SFT-001", description="Cloud services"),
        ]
        db.add_all(sample_codes)
        db.commit()


# Startup event to seed database
@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()


# API Endpoints
@app.get("/categories", response_model=List[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    """List all expense categories"""
    categories = db.query(Category).all()
    return categories


@app.get("/categories/{category_id}/codes", response_model=List[ExpenseCodeResponse])
def get_category_codes(category_id: int, db: Session = Depends(get_db)):
    """List all expense codes for a specific category"""
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    
    codes = db.query(ExpenseCode).filter(ExpenseCode.category_id == category_id).all()
    return codes


@app.post("/categories/{category_id}/codes", response_model=ExpenseCodeResponse, status_code=201)
def create_expense_code(
    category_id: int,
    code_data: ExpenseCodeCreate,
    db: Session = Depends(get_db)
):
    """Add a new expense code to a specific category"""
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    
    new_code = ExpenseCode(
        category_id=category_id,
        code=code_data.code,
        description=code_data.description
    )
    db.add(new_code)
    db.commit()
    db.refresh(new_code)
    
    return new_code


# Health check endpoint
@app.get("/health")
def health_check():
    return {"status": "healthy"}