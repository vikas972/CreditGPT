from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date, datetime, timedelta
import json

from models.database import get_db, engine, test_connection
from models import (
    User, Bank, SpendingCategory, CreditCard, 
    Transaction, Reward, Alert, CardFeature
)

# Test database connection on startup
print("🔍 Testing database connection...")
if not test_connection():
    print("⚠️  Warning: Database connection failed. Some endpoints may not work.")

# Create FastAPI app
app = FastAPI(
    title="FinanceGPT API",
    description="Backend API for FinanceGPT application with PostgreSQL",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=False,  # Set to False when allowing all origins
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Health check endpoint
@app.get("/")
async def root():
    return {"message": "FinanceGPT API is running!", "database": "PostgreSQL"}

# User endpoints
@app.options("/api/users")
async def options_users():
    """Handle CORS preflight for users endpoint"""
    from fastapi import Response
    response = Response()
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "*"
    response.headers["Access-Control-Allow-Credentials"] = "true"
    return response

@app.get("/api/users", response_model=List[dict])
async def get_users(db: Session = Depends(get_db)):
    """Get all users"""
    users = db.query(User).all()
    return [
        {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "phone": user.phone,
            "credit_score": user.credit_score,
            "annual_income": user.annual_income,
            "occupation": user.occupation
        }
        for user in users
    ]

@app.get("/api/users/{user_id}", response_model=dict)
async def get_user(user_id: int, db: Session = Depends(get_db)):
    """Get user by ID"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "phone": user.phone,
        "date_of_birth": user.date_of_birth.isoformat() if user.date_of_birth else None,
        "pan_number": user.pan_number,
        "aadhaar_number": user.aadhaar_number,
        "address": user.address,
        "occupation": user.occupation,
        "annual_income": user.annual_income,
        "credit_score": user.credit_score,
        "member_since": user.member_since.isoformat() if user.member_since else None
    }

# Credit Card endpoints
@app.get("/api/credit-cards", response_model=List[dict])
async def get_credit_cards(
    db: Session = Depends(get_db),
    user_id: Optional[int] = Query(None),
    bank_id: Optional[int] = Query(None)
):
    """Get credit cards with optional filters"""
    query = db.query(CreditCard).join(Bank).join(User)
    
    if user_id:
        query = query.filter(CreditCard.user_id == user_id)
    if bank_id:
        query = query.filter(CreditCard.bank_id == bank_id)
    
    cards = query.all()
    return [
        {
            "id": card.id,
            "name": card.name,
            "bank_name": card.bank.name,
            "type": card.type,
            "annual_fee": card.annual_fee,
            "interest_rate": card.interest_rate,
            "credit_limit": card.credit_limit,
            "current_balance": card.current_balance,
            "rating": card.rating,
            "is_recommended": card.is_recommended,
            "image_url": card.image_url,
            "user_name": card.user.name
        }
        for card in cards
    ]

@app.get("/api/credit-cards/{card_id}", response_model=dict)
async def get_credit_card(card_id: int, db: Session = Depends(get_db)):
    """Get credit card by ID with full details"""
    card = db.query(CreditCard).filter(CreditCard.id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Credit card not found")
    
    # Get features
    features = db.query(CardFeature).filter(CardFeature.credit_card_id == card_id).all()
    
    return {
        "id": card.id,
        "name": card.name,
        "card_number": card.card_number,
        "bank": {
            "id": card.bank.id,
            "name": card.bank.name,
            "logo_url": card.bank.logo_url,
            "website": card.bank.website
        },
        "type": card.type,
        "annual_fee": card.annual_fee,
        "interest_rate": card.interest_rate,
        "credit_limit": card.credit_limit,
        "current_balance": card.current_balance,
        "expiry_date": card.expiry_date.isoformat() if card.expiry_date else None,
        "status": card.status,
        "rating": card.rating,
        "is_recommended": card.is_recommended,
        "image_url": card.image_url,
        "features": [{"name": f.name, "description": f.description} for f in features]
    }

# Transaction endpoints
@app.get("/api/transactions", response_model=List[dict])
async def get_transactions(
    db: Session = Depends(get_db),
    user_id: Optional[int] = Query(None),
    card_id: Optional[int] = Query(None),
    category_id: Optional[int] = Query(None),
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    limit: int = Query(100, le=1000)
):
    """Get transactions with optional filters"""
    query = db.query(Transaction).join(SpendingCategory).join(CreditCard).join(User)
    
    if user_id:
        query = query.filter(Transaction.user_id == user_id)
    if card_id:
        query = query.filter(Transaction.credit_card_id == card_id)
    if category_id:
        query = query.filter(Transaction.category_id == category_id)
    if start_date:
        query = query.filter(Transaction.transaction_date >= date.fromisoformat(start_date))
    if end_date:
        query = query.filter(Transaction.transaction_date <= date.fromisoformat(end_date))
    
    transactions = query.order_by(Transaction.transaction_date.desc()).limit(limit).all()
    
    return [
        {
            "id": t.id,
            "description": t.description,
            "amount": t.amount,
            "category": {
                "id": t.category.id,
                "name": t.category.name,
                "color": t.category.color,
                "icon": t.category.icon
            },
            "transaction_date": t.transaction_date.isoformat(),
            "merchant": t.merchant,
            "location": t.location,
            "credit_card": {
                "id": t.credit_card.id,
                "name": t.credit_card.name,
                "bank_name": t.credit_card.bank.name
            },
            "user_name": t.user.name
        }
        for t in transactions
    ]

# Spending analysis endpoints
@app.get("/api/spending-analysis/{user_id}")
async def get_spending_analysis(user_id: int, db: Session = Depends(get_db)):
    """Get spending analysis for a user"""
    # Get transactions for the last 6 months
    six_months_ago = date.today() - timedelta(days=180)
    
    transactions = db.query(Transaction).filter(
        Transaction.user_id == user_id,
        Transaction.transaction_date >= six_months_ago
    ).all()
    
    # Group by category
    category_totals = {}
    for t in transactions:
        cat_name = t.category.name
        if cat_name not in category_totals:
            category_totals[cat_name] = {
                "amount": 0,
                "count": 0,
                "color": t.category.color,
                "icon": t.category.icon
            }
        category_totals[cat_name]["amount"] += t.amount
        category_totals[cat_name]["count"] += 1
    
    # Calculate percentages
    total_amount = sum(cat["amount"] for cat in category_totals.values())
    for cat in category_totals.values():
        cat["percentage"] = round((cat["amount"] / total_amount * 100), 1) if total_amount > 0 else 0
    
    # Monthly spending trends
    monthly_data = {}
    for t in transactions:
        month_key = t.transaction_date.strftime("%Y-%m")
        if month_key not in monthly_data:
            monthly_data[month_key] = {}
        
        cat_name = t.category.name
        if cat_name not in monthly_data[month_key]:
            monthly_data[month_key][cat_name] = 0
        monthly_data[month_key][cat_name] += t.amount
    
    # Format monthly data for charts
    chart_data = []
    for month in sorted(monthly_data.keys()):
        month_data = {"month": month}
        for cat_name in category_totals.keys():
            month_data[cat_name.lower()] = monthly_data[month].get(cat_name, 0)
        chart_data.append(month_data)
    
    return {
        "category_breakdown": list(category_totals.values()),
        "monthly_trends": chart_data,
        "total_spending": total_amount,
        "total_transactions": len(transactions)
    }

# Dashboard summary endpoint
@app.get("/api/dashboard/{user_id}")
async def get_dashboard_summary(user_id: int, db: Session = Depends(get_db)):
    """Get dashboard summary data for a user"""
    # Get user's credit cards
    cards = db.query(CreditCard).filter(CreditCard.user_id == user_id).all()
    
    # Calculate totals
    total_credit_limit = sum(card.credit_limit for card in cards)
    total_balance = sum(card.current_balance for card in cards)
    total_available = total_credit_limit - total_balance
    credit_utilization = (total_balance / total_credit_limit * 100) if total_credit_limit > 0 else 0
    
    # Get recent transactions
    recent_transactions = db.query(Transaction).filter(
        Transaction.user_id == user_id
    ).order_by(Transaction.transaction_date.desc()).limit(5).all()
    
    # Get rewards
    rewards = db.query(Reward).filter(Reward.user_id == user_id).all()
    total_rewards = sum(reward.amount for reward in rewards if reward.type == "cashback")
    
    # Get alerts
    alerts = db.query(Alert).filter(
        Alert.user_id == user_id,
        Alert.is_read == False
    ).order_by(Alert.created_at.desc()).limit(3).all()
    
    return {
        "summary": {
            "total_credit_limit": total_credit_limit,
            "total_balance": total_balance,
            "total_available": total_available,
            "credit_utilization": round(credit_utilization, 1),
            "total_rewards": total_rewards
        },
        "credit_cards": [
            {
                "id": card.id,
                "name": card.name,
                "bank_name": card.bank.name,
                "credit_limit": card.credit_limit,
                "current_balance": card.current_balance,
                "due_date": (date.today() + timedelta(days=25)).isoformat(),  # Mock due date
                "rewards": sum(r.amount for r in rewards if r.credit_card_id == card.id and r.type == "cashback")
            }
            for card in cards
        ],
        "recent_transactions": [
            {
                "id": t.id,
                "description": t.description,
                "amount": t.amount,
                "category": t.category.name,
                "date": t.transaction_date.isoformat(),
                "card": t.credit_card.name
            }
            for t in recent_transactions
        ],
        "alerts": [
            {
                "id": alert.id,
                "type": alert.type,
                "title": alert.title,
                "message": alert.message,
                "priority": alert.priority
            }
            for alert in alerts
        ]
    }

# Bank endpoints
@app.get("/api/banks", response_model=List[dict])
async def get_banks(db: Session = Depends(get_db)):
    """Get all banks"""
    banks = db.query(Bank).all()
    return [
        {
            "id": bank.id,
            "name": bank.name,
            "logo_url": bank.logo_url,
            "website": bank.website,
            "customer_care": bank.customer_care
        }
        for bank in banks
    ]

# Category endpoints
@app.get("/api/categories", response_model=List[dict])
async def get_categories(db: Session = Depends(get_db)):
    """Get all spending categories"""
    categories = db.query(SpendingCategory).all()
    return [
        {
            "id": category.id,
            "name": category.name,
            "color": category.color,
            "icon": category.icon
        }
        for category in categories
    ]

# Rewards endpoints
@app.get("/api/rewards/{user_id}", response_model=List[dict])
async def get_user_rewards(user_id: int, db: Session = Depends(get_db)):
    """Get rewards for a user"""
    rewards = db.query(Reward).filter(Reward.user_id == user_id).all()
    return [
        {
            "id": reward.id,
            "type": reward.type,
            "amount": reward.amount,
            "description": reward.description,
            "earned_date": reward.earned_date.isoformat(),
            "expiry_date": reward.expiry_date.isoformat() if reward.expiry_date else None,
            "is_redeemed": reward.is_redeemed,
            "credit_card_name": reward.credit_card.name
        }
        for reward in rewards
    ]

# Alerts endpoints
@app.get("/api/alerts/{user_id}", response_model=List[dict])
async def get_user_alerts(user_id: int, db: Session = Depends(get_db)):
    """Get alerts for a user"""
    alerts = db.query(Alert).filter(Alert.user_id == user_id).order_by(Alert.created_at.desc()).all()
    return [
        {
            "id": alert.id,
            "type": alert.type,
            "title": alert.title,
            "message": alert.message,
            "is_read": alert.is_read,
            "priority": alert.priority,
            "created_at": alert.created_at.isoformat()
        }
        for alert in alerts
    ]

@app.put("/api/alerts/{alert_id}/read")
async def mark_alert_read(alert_id: int, db: Session = Depends(get_db)):
    """Mark an alert as read"""
    alert = db.query(Alert).filter(Alert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    
    alert.is_read = True
    alert.read_at = datetime.now()
    db.commit()
    
    return {"message": "Alert marked as read"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
