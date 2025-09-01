from sqlalchemy.orm import Session
from models.database import engine, SessionLocal
from models import (
    Base, User, Bank, SpendingCategory, CreditCard, 
    Transaction, Reward, Alert, CardFeature
)
from datetime import date, datetime, timedelta
import random

def create_tables():
    """Create all database tables"""
    Base.metadata.create_all(bind=engine)

def create_sample_data():
    """Create sample data for the application"""
    db = SessionLocal()
    
    try:
        # Create spending categories
        categories = [
            {"name": "Shopping", "color": "#3B82F6", "icon": "ShoppingBag"},
            {"name": "Dining", "color": "#10B981", "icon": "Coffee"},
            {"name": "Travel", "color": "#F59E0B", "icon": "Plane"},
            {"name": "Fuel", "color": "#EF4444", "icon": "Car"},
            {"name": "Entertainment", "color": "#8B5CF6", "icon": "Film"},
            {"name": "Healthcare", "color": "#06B6D4", "icon": "Heart"},
            {"name": "Education", "color": "#84CC16", "icon": "BookOpen"},
            {"name": "Utilities", "color": "#F97316", "icon": "Zap"},
            {"name": "Others", "color": "#6B7280", "icon": "MoreHorizontal"}
        ]
        
        for cat_data in categories:
            category = SpendingCategory(**cat_data)
            db.add(category)
        
        # Create banks
        banks = [
            {"name": "HDFC Bank", "logo_url": "https://example.com/hdfc.png", "website": "https://www.hdfcbank.com"},
            {"name": "ICICI Bank", "logo_url": "https://example.com/icici.png", "website": "https://www.icicibank.com"},
            {"name": "SBI", "logo_url": "https://example.com/sbi.png", "website": "https://www.sbi.co.in"},
            {"name": "Axis Bank", "logo_url": "https://example.com/axis.png", "website": "https://www.axisbank.com"},
            {"name": "Kotak Mahindra", "logo_url": "https://example.com/kotak.png", "website": "https://www.kotak.com"},
            {"name": "Citibank", "logo_url": "https://example.com/citi.png", "website": "https://www.citibank.co.in"}
        ]
        
        for bank_data in banks:
            bank = Bank(**bank_data)
            db.add(bank)
        
        db.commit()
        
        # Create 10 user profiles
        users_data = [
            {
                "name": "Rahul Sharma", "email": "rahul.sharma@email.com", "phone": "+91 98765 43210",
                "date_of_birth": date(1990, 5, 15), "pan_number": "ABCDE1234F", "aadhaar_number": "123456789012",
                "address": "123, Green Park, New Delhi - 110016", "occupation": "Software Engineer", "annual_income": 1200000, "credit_score": 785
            },
            {
                "name": "Priya Patel", "email": "priya.patel@email.com", "phone": "+91 98765 43211",
                "date_of_birth": date(1988, 8, 22), "pan_number": "BCDEF2345G", "aadhaar_number": "123456789013",
                "address": "456, Bandra West, Mumbai - 400050", "occupation": "Marketing Manager", "annual_income": 1500000, "credit_score": 820
            },
            {
                "name": "Amit Kumar", "email": "amit.kumar@email.com", "phone": "+91 98765 43212",
                "date_of_birth": date(1992, 3, 10), "pan_number": "CDEFG3456H", "aadhaar_number": "123456789014",
                "address": "789, Koramangala, Bangalore - 560034", "occupation": "Data Scientist", "annual_income": 1800000, "credit_score": 750
            },
            {
                "name": "Neha Singh", "email": "neha.singh@email.com", "phone": "+91 98765 43213",
                "date_of_birth": date(1991, 12, 5), "pan_number": "DEFGH4567I", "aadhaar_number": "123456789015",
                "address": "321, Salt Lake, Kolkata - 700091", "occupation": "Financial Analyst", "annual_income": 1100000, "credit_score": 790
            },
            {
                "name": "Vikram Malhotra", "email": "vikram.malhotra@email.com", "phone": "+91 98765 43214",
                "date_of_birth": date(1987, 7, 18), "pan_number": "EFGHI5678J", "aadhaar_number": "123456789016",
                "address": "654, Banjara Hills, Hyderabad - 500034", "occupation": "Business Owner", "annual_income": 2500000, "credit_score": 850
            },
            {
                "name": "Anjali Desai", "email": "anjali.desai@email.com", "phone": "+91 98765 43215",
                "date_of_birth": date(1993, 4, 25), "pan_number": "FGHIJ6789K", "aadhaar_number": "123456789017",
                "address": "987, Vasant Vihar, New Delhi - 110057", "occupation": "Doctor", "annual_income": 2000000, "credit_score": 810
            },
            {
                "name": "Rajesh Iyer", "email": "rajesh.iyer@email.com", "phone": "+91 98765 43216",
                "date_of_birth": date(1989, 11, 8), "pan_number": "GHIJK7890L", "aadhaar_number": "123456789018",
                "address": "147, Powai, Mumbai - 400076", "occupation": "Product Manager", "annual_income": 1600000, "credit_score": 780
            },
            {
                "name": "Sneha Reddy", "email": "sneha.reddy@email.com", "phone": "+91 98765 43217",
                "date_of_birth": date(1994, 6, 12), "pan_number": "HIJKL8901M", "aadhaar_number": "123456789019",
                "address": "258, Jubilee Hills, Hyderabad - 500033", "occupation": "UX Designer", "annual_income": 900000, "credit_score": 720
            },
            {
                "name": "Karan Mehta", "email": "karan.mehta@email.com", "phone": "+91 98765 43218",
                "date_of_birth": date(1990, 9, 30), "pan_number": "IJKLM9012N", "aadhaar_number": "123456789020",
                "address": "369, Indiranagar, Bangalore - 560038", "occupation": "Consultant", "annual_income": 1400000, "credit_score": 760
            },
            {
                "name": "Pooja Verma", "email": "pooja.verma@email.com", "phone": "+91 98765 43219",
                "date_of_birth": date(1992, 1, 14), "pan_number": "JKLMN0123O", "aadhaar_number": "123456789021",
                "address": "741, Sector 15, Chandigarh - 160015", "occupation": "Teacher", "annual_income": 800000, "credit_score": 700
            }
        ]
        
        users = []
        for user_data in users_data:
            user = User(**user_data)
            db.add(user)
            users.append(user)
        
        db.commit()
        
        # Create credit cards for each user
        credit_cards_data = [
            # HDFC Regalia
            {"name": "HDFC Regalia", "bank_id": 1, "type": "Premium", "annual_fee": 2500, "interest_rate": 3.49, "credit_limit": 500000, "rating": 4.8, "is_recommended": True},
            # ICICI Amazon Pay
            {"name": "ICICI Amazon Pay", "bank_id": 2, "type": "Cashback", "annual_fee": 0, "interest_rate": 3.99, "credit_limit": 300000, "rating": 4.6, "is_recommended": False},
            # SBI SimplyCLICK
            {"name": "SBI SimplyCLICK", "bank_id": 3, "type": "Online Shopping", "annual_fee": 999, "interest_rate": 3.99, "credit_limit": 200000, "rating": 4.4, "is_recommended": False},
            # Axis Flipkart
            {"name": "Axis Flipkart", "bank_id": 4, "type": "E-commerce", "annual_fee": 500, "interest_rate": 3.99, "credit_limit": 250000, "rating": 4.5, "is_recommended": False},
            # Kotak Mahindra
            {"name": "Kotak Mahindra Rewards", "bank_id": 5, "type": "Rewards", "annual_fee": 1500, "interest_rate": 3.99, "credit_limit": 400000, "rating": 4.3, "is_recommended": False},
            # Citibank PremierMiles
            {"name": "Citibank PremierMiles", "bank_id": 6, "type": "Travel", "annual_fee": 3000, "interest_rate": 3.49, "credit_limit": 600000, "rating": 4.7, "is_recommended": True}
        ]
        
        credit_cards = []
        for i, user in enumerate(users):
            # Give each user 2-3 credit cards
            num_cards = random.randint(2, 3)
            user_cards = random.sample(credit_cards_data, num_cards)
            
            for card_data in user_cards:
                card = CreditCard(
                    **card_data,
                    user_id=user.id,
                    card_number=f"**** **** **** {1000 + i*100 + len(credit_cards)}",
                    current_balance=random.randint(0, int(card_data["credit_limit"] * 0.3)),
                    expiry_date=date.today() + timedelta(days=random.randint(365, 1095))
                )
                db.add(card)
                credit_cards.append(card)
        
        db.commit()
        
        # Create transactions for the last 6 months
        merchants = ["Amazon.in", "Starbucks", "Indian Oil", "BookMyShow", "Swiggy", "Zomato", "Uber", "Ola", "Netflix", "Prime Video", "Flipkart", "Myntra", "Reliance Digital", "Croma", "Tata Cliq"]
        
        for user in users:
            for card in [c for c in credit_cards if c.user_id == user.id]:
                # Create 20-50 transactions per card
                num_transactions = random.randint(20, 50)
                
                for _ in range(num_transactions):
                    # Random date in last 6 months
                    days_ago = random.randint(0, 180)
                    transaction_date = date.today() - timedelta(days=days_ago)
                    
                    # Random category and amount
                    category_id = random.randint(1, 9)
                    amount = random.randint(100, 10000)
                    
                    transaction = Transaction(
                        user_id=user.id,
                        credit_card_id=card.id,
                        category_id=category_id,
                        description=random.choice(merchants),
                        amount=amount,
                        transaction_date=transaction_date,
                        merchant=random.choice(merchants),
                        location=f"Location {random.randint(1, 100)}"
                    )
                    db.add(transaction)
        
        db.commit()
        
        # Create rewards
        for user in users:
            for card in [c for c in credit_cards if c.user_id == user.id]:
                # Create rewards based on spending
                total_spending = sum(t.amount for t in db.query(Transaction).filter_by(user_id=user.id, credit_card_id=card.id).all())
                
                if total_spending > 0:
                    # Cashback reward
                    cashback_amount = total_spending * 0.02  # 2% cashback
                    reward = Reward(
                        user_id=user.id,
                        credit_card_id=card.id,
                        type="cashback",
                        amount=cashback_amount,
                        description=f"Cashback for {card.name}",
                        earned_date=datetime.now()
                    )
                    db.add(reward)
                    
                    # Points reward
                    points = int(total_spending / 100)  # 1 point per 100 spent
                    if points > 0:
                        points_reward = Reward(
                            user_id=user.id,
                            credit_card_id=card.id,
                            type="points",
                            amount=points,
                            description=f"Reward points for {card.name}",
                            earned_date=datetime.now()
                        )
                        db.add(points_reward)
        
        db.commit()
        
        # Create alerts
        for user in users:
            # Bill due alert
            alert = Alert(
                user_id=user.id,
                type="warning",
                title="Bill Due Reminder",
                message=f"Your credit card bill is due in 10 days. Please make the payment to avoid late fees.",
                priority="high"
            )
            db.add(alert)
            
            # Rewards earned alert
            total_rewards = sum(r.amount for r in db.query(Reward).filter_by(user_id=user.id).all())
            if total_rewards > 0:
                reward_alert = Alert(
                    user_id=user.id,
                    type="success",
                    title="Rewards Earned",
                    message=f"Congratulations! You've earned ₹{total_rewards:.2f} in rewards this month.",
                    priority="medium"
                )
                db.add(reward_alert)
        
        db.commit()
        
        # Create card features
        features_data = [
            "Airport Lounge Access", "Travel Insurance", "Concierge Services", "No Annual Fee", 
            "Amazon Prime Benefits", "Contactless Payments", "Online Shopping Rewards", 
            "Movie Ticket Discounts", "Fuel Surcharge Waiver", "Flipkart Vouchers", 
            "No Cost EMI", "Welcome Benefits", "Reward Points", "Miles", "Cashback"
        ]
        
        for card in credit_cards:
            # Add 3-5 features per card
            num_features = random.randint(3, 5)
            card_features = random.sample(features_data, num_features)
            
            for feature_name in card_features:
                feature = CardFeature(
                    credit_card_id=card.id,
                    name=feature_name,
                    description=f"{feature_name} feature for {card.name}"
                )
                db.add(feature)
        
        db.commit()
        
        print("Database initialized successfully with sample data!")
        print(f"Created {len(users)} users")
        print(f"Created {len(credit_cards)} credit cards")
        print(f"Created {len(db.query(Transaction).all())} transactions")
        print(f"Created {len(db.query(Reward).all())} rewards")
        print(f"Created {len(db.query(Alert).all())} alerts")
        
    except Exception as e:
        print(f"Error creating sample data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("Creating database tables...")
    create_tables()
    
    print("Creating sample data...")
    create_sample_data()
    
    print("Database initialization complete!")
