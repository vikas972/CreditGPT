from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class Reward(Base):
    __tablename__ = "rewards"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    credit_card_id = Column(Integer, ForeignKey("credit_cards.id"), nullable=False)
    type = Column(String(50), nullable=False)  # cashback, points, miles
    amount = Column(Float, nullable=False)
    description = Column(Text)
    earned_date = Column(DateTime, nullable=False)
    expiry_date = Column(DateTime)
    is_redeemed = Column(Boolean, default=False)
    redeemed_date = Column(DateTime)
    created_at = Column(DateTime, default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="rewards")
    credit_card = relationship("CreditCard", back_populates="rewards")
