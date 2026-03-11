"""
Backend Tests for Archa Expense Management API
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from main import app, Base, get_db, Category

# Test database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


@pytest.fixture(autouse=True)
def setup_database():
    """Create tables and seed test data before each test"""
    Base.metadata.create_all(bind=engine)
    
    # Seed test category
    db = TestingSessionLocal()
    test_category = Category(id=1, name="Test Category")
    db.add(test_category)
    db.commit()
    db.close()
    
    yield
    
    Base.metadata.drop_all(bind=engine)


def test_get_categories():
    """Test that GET /categories returns all categories"""
    response = client.get("/categories")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1
    assert data[0]["name"] == "Test Category"


def test_post_expense_code_saves_to_database():
    """
    Test that POST /categories/{id}/codes successfully saves a new expense code.
    This is the meaningful test required by the challenge.
    """
    # Create a new expense code
    new_code_data = {
        "code": "TEST-001",
        "description": "Test expense code description"
    }
    
    response = client.post("/categories/1/codes", json=new_code_data)
    
    # Verify the response
    assert response.status_code == 201
    data = response.json()
    assert data["code"] == "TEST-001"
    assert data["description"] == "Test expense code description"
    assert data["category_id"] == 1
    assert "id" in data
    
    # Verify the code was actually saved by fetching it
    get_response = client.get("/categories/1/codes")
    assert get_response.status_code == 200
    codes = get_response.json()
    assert any(code["code"] == "TEST-001" for code in codes)


def test_post_expense_code_to_nonexistent_category():
    """Test that adding a code to a non-existent category returns 404"""
    new_code_data = {
        "code": "FAIL-001",
        "description": "This should fail"
    }
    
    response = client.post("/categories/999/codes", json=new_code_data)
    assert response.status_code == 404


def test_get_codes_for_nonexistent_category():
    """Test that fetching codes for a non-existent category returns 404"""
    response = client.get("/categories/999/codes")
    assert response.status_code == 404