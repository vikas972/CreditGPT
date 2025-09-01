from sqlalchemy import Column, Integer, String, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class SpendingCategory(Base):
    __tablename__ = "spending_categories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False, unique=True)
    color = Column(String(7))  # Hex color code
    icon = Column(String(50))  # Icon name
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    transactions = relationship("Transaction", back_populates="category")
