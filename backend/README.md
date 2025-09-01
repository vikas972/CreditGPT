# FinanceGPT Backend

A comprehensive backend API for the FinanceGPT application, providing database-driven financial data management.

## Features

- **User Management**: 10 sample user profiles with complete financial information
- **Credit Card Management**: Multiple credit cards per user with detailed features
- **Transaction Tracking**: Comprehensive spending data with categorization
- **Rewards System**: Cashback and points tracking
- **Spending Analysis**: Category-wise breakdown and monthly trends
- **Dashboard**: Real-time financial summaries and alerts
- **Bank Information**: Complete bank details and card offerings

## Database Schema

### Core Tables

1. **users** - User profiles, credit scores, personal information
2. **banks** - Bank information and details
3. **credit_cards** - Credit card details, limits, balances
4. **transactions** - Spending transactions with categories
5. **spending_categories** - Budget categories with colors and icons
6. **rewards** - Cashback, points, and rewards tracking
7. **alerts** - Notifications and warnings
8. **card_features** - Card benefits and features

### Sample Data

- **10 User Profiles**: Complete with personal and financial information
- **6 Banks**: Major Indian banks (HDFC, ICICI, SBI, Axis, Kotak, Citibank)
- **20-30 Credit Cards**: Distributed among users with realistic data
- **500+ Transactions**: 6 months of spending data across all categories
- **Rewards & Alerts**: Realistic financial rewards and notifications

## Setup Instructions

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Initialize Database

```bash
python init_db.py
```

This will:
- Create all database tables
- Populate with sample data
- Set up relationships between entities

### 3. Run the Backend Server

```bash
python run_backend.py
```

Or directly with uvicorn:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### Base URL: `http://localhost:8000`

### Core Endpoints

- `GET /` - Health check
- `GET /docs` - Interactive API documentation (Swagger UI)

### User Management

- `GET /api/users` - Get all users
- `GET /api/users/{user_id}` - Get specific user details

### Credit Cards

- `GET /api/credit-cards` - Get all credit cards (with filters)
- `GET /api/credit-cards/{card_id}` - Get specific card details

### Transactions

- `GET /api/transactions` - Get transactions (with filters)
- `GET /api/spending-analysis/{user_id}` - Get spending analysis

### Dashboard

- `GET /api/dashboard/{user_id}` - Get dashboard summary

### Supporting Data

- `GET /api/banks` - Get all banks
- `GET /api/categories` - Get spending categories
- `GET /api/rewards/{user_id}` - Get user rewards
- `GET /api/alerts/{user_id}` - Get user alerts
- `PUT /api/alerts/{alert_id}/read` - Mark alert as read

## Database Configuration

The application uses SQLite by default for development. To use PostgreSQL:

1. Set environment variable: `DATABASE_URL=postgresql://user:password@localhost/dbname`
2. Install PostgreSQL dependencies: `pip install psycopg2-binary`

## Sample User IDs

For testing the API endpoints, you can use these user IDs:

- **User 1**: Rahul Sharma (Software Engineer, Credit Score: 785)
- **User 2**: Priya Patel (Marketing Manager, Credit Score: 820)
- **User 3**: Amit Kumar (Data Scientist, Credit Score: 750)
- **User 4**: Neha Singh (Financial Analyst, Credit Score: 790)
- **User 5**: Vikram Malhotra (Business Owner, Credit Score: 850)
- **User 6**: Anjali Desai (Doctor, Credit Score: 810)
- **User 7**: Rajesh Iyer (Product Manager, Credit Score: 780)
- **User 8**: Sneha Reddy (UX Designer, Credit Score: 720)
- **User 9**: Karan Mehta (Consultant, Credit Score: 760)
- **User 10**: Pooja Verma (Teacher, Credit Score: 700)

## API Usage Examples

### Get Dashboard Data for User 1
```bash
curl http://localhost:8000/api/dashboard/1
```

### Get Spending Analysis for User 1
```bash
curl http://localhost:8000/api/spending-analysis/1
```

### Get All Credit Cards
```bash
curl http://localhost:8000/api/credit-cards
```

### Get Transactions for User 1
```bash
curl http://localhost:8000/api/transactions?user_id=1&limit=10
```

## Frontend Integration

The backend is configured with CORS to work with the React frontend running on:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (Alternative)

## Data Structure

### Spending Categories
- Shopping, Dining, Travel, Fuel, Entertainment
- Healthcare, Education, Utilities, Others

### Credit Card Types
- Premium, Cashback, Online Shopping, E-commerce
- Rewards, Travel

### Transaction Data
- Amount, category, merchant, location
- Date, credit card, user association

## Development

### Adding New Features
1. Create new model in `models/` directory
2. Add to `models/__init__.py`
3. Create API endpoints in `main.py`
4. Update database initialization if needed

### Database Migrations
For production use, consider using Alembic for database migrations.

## Troubleshooting

### Common Issues

1. **Database Connection Error**: Ensure SQLite file is writable
2. **Import Errors**: Check Python path and model imports
3. **CORS Issues**: Verify frontend URL in CORS configuration

### Logs
Check console output for detailed error messages and API request logs.

## License

This project is part of the FinanceGPT application suite.
