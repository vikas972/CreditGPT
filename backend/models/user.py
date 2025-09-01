from sqlalchemy import Column, Integer, String, Date, Float, DateTime, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    phone = Column(String(20))
    date_of_birth = Column(Date)
    pan_number = Column(String(10))
    aadhaar_number = Column(String(12))
    address = Column(Text)
    occupation = Column(String(100))
    annual_income = Column(Float)
    credit_score = Column(Integer)
    member_since = Column(DateTime, default=func.now())
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # Relationships
    credit_cards = relationship("CreditCard", back_populates="user")
    transactions = relationship("Transaction", back_populates="user")
    rewards = relationship("Reward", back_populates="user")
    alerts = relationship("Alert", back_populates="user")
