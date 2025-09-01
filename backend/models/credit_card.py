from sqlalchemy import Column, Integer, String, Float, Date, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class CreditCard(Base):
    __tablename__ = "credit_cards"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    card_number = Column(String(19))  # Masked card number
    bank_id = Column(Integer, ForeignKey("banks.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    type = Column(String(50))  # Premium, Cashback, Shopping, etc.
    annual_fee = Column(Float, default=0)
    interest_rate = Column(Float)
    credit_limit = Column(Float, nullable=False)
    current_balance = Column(Float, default=0)
    expiry_date = Column(Date)
    status = Column(String(20), default="active")  # active, inactive, expired
    rating = Column(Float, default=0)
    is_recommended = Column(Boolean, default=False)
    image_url = Column(String(255))
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # Relationships
    bank = relationship("Bank", back_populates="credit_cards")
    user = relationship("User", back_populates="credit_cards")
    transactions = relationship("Transaction", back_populates="credit_card")
    rewards = relationship("Reward", back_populates="credit_card")
    features = relationship("CardFeature", back_populates="credit_card")
