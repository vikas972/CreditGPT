# FinanceGPT - AI-Powered Credit Card Management Platform

A comprehensive full-stack application that provides AI-powered insights for credit card management, spending analysis, and financial recommendations.

## 🚀 Features

### Core Functionality
- **User Management**: Multi-user support with dynamic user selection
- **Credit Card Dashboard**: Real-time credit card analytics and insights
- **Spending Analysis**: Detailed spending patterns and category breakdowns
- **AI-Powered Insights**: Smart recommendations and financial advice
- **Responsive Design**: Modern UI that works on all devices

### Key Components
- **Dynamic Dashboard**: Personalized credit card overview with charts and metrics
- **User Selection**: Dropdown to switch between different users
- **Real-time Data**: Live API integration with PostgreSQL database
- **Beautiful UI**: Modern design with gradients, animations, and smooth transitions

## 🏗️ Architecture

### Backend (FastAPI + PostgreSQL)
- **Framework**: FastAPI with Python 3.8+
- **Database**: PostgreSQL with SQLAlchemy ORM
- **API**: RESTful endpoints for user data, credit cards, and analytics
- **CORS**: Configured for cross-origin requests

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **UI Library**: Shadcn/ui components with Tailwind CSS
- **Charts**: Recharts for data visualization
- **State Management**: React Context for user management
- **Build Tool**: Vite for fast development and building

## 📋 Prerequisites

Before running the application, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **PostgreSQL** (v12 or higher)
- **Git**

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd financeGPT
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

#### Database Setup
1. **Install PostgreSQL** (if not already installed)
2. **Create Database**:
   ```sql
   CREATE DATABASE financegpt;
   CREATE USER postgres WITH PASSWORD 'postgres';
   GRANT ALL PRIVILEGES ON DATABASE financegpt TO postgres;
   ```

3. **Configure Environment**:
   ```bash
   cp env.example .env
   ```
   
   Update `.env` file with your database credentials:
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/financegpt
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_DB=financegpt
   ```

4. **Initialize Database**:
   ```bash
   python init_db.py
   ```

#### Start Backend Server
```bash
python main.py
```
The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Development Server
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`

## 🚀 Quick Start

### Option 1: Using Setup Scripts
```bash
# Make setup scripts executable
chmod +x setup.sh setup_postgres.sh

# Run the main setup script
./setup.sh
```

### Option 2: Manual Setup
1. **Start PostgreSQL service**
2. **Run backend**: `cd backend && python main.py`
3. **Run frontend**: `cd frontend && npm run dev`
4. **Open browser**: Navigate to `http://localhost:5173`

## 📁 Project Structure

```
financeGPT/
├── backend/                 # FastAPI backend
│   ├── agents/             # AI agents and workflows
│   ├── configs/            # Configuration files
│   ├── models/             # Database models
│   ├── protocols/          # Communication protocols
│   ├── services/           # Business logic services
│   ├── tools/              # Utility tools
│   ├── workflows/          # AI workflows
│   ├── main.py             # FastAPI application entry point
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts (UserContext)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── hooks/          # Custom React hooks
│   ├── package.json        # Node.js dependencies
│   └── vite.config.ts      # Vite configuration
├── docker-compose.yml      # Docker configuration
├── setup.sh               # Main setup script
├── setup_postgres.sh      # PostgreSQL setup script
└── README.md              # This file
```

## 🔧 API Endpoints

### User Management
- `GET /api/users` - Get all users
- `GET /api/users/{user_id}` - Get specific user

### Dashboard Data
- `GET /api/dashboard/{user_id}` - Get dashboard summary
- `GET /api/spending-analysis/{user_id}` - Get spending analysis

### Credit Cards
- `GET /api/credit-cards/{user_id}` - Get user's credit cards

## 🎨 UI Components

### Key Pages
- **Home**: Personalized dashboard with user stats and alerts
- **Dashboard**: Detailed credit card analytics and charts
- **Cards**: Credit card management and comparison
- **Profile**: User profile and settings

### Key Features
- **User Selector**: Dropdown to switch between users
- **Dynamic Data**: Real-time updates based on user selection
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Gradient backgrounds, smooth animations

## 🐳 Docker Support

### Using Docker Compose
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```

## 🔍 Development

### Backend Development
```bash
cd backend
# Install development dependencies
pip install -r requirements.txt

# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development
```bash
cd frontend
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📊 Database Schema

### Key Tables
- **users**: User profiles and information
- **credit_cards**: Credit card details and limits
- **transactions**: Transaction history
- **spending_categories**: Spending categorization
- **rewards**: Rewards and cashback tracking

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check database credentials in `.env`
   - Verify database exists

2. **CORS Issues**
   - Backend CORS is configured for `localhost:5173`
   - Check if frontend is running on correct port

3. **API Connection Failed**
   - Ensure backend is running on `http://localhost:8000`
   - Check network connectivity
   - Verify API endpoints are accessible

4. **Frontend Build Issues**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

### Logs and Debugging
- **Backend logs**: Check terminal where `python main.py` is running
- **Frontend logs**: Check browser developer console
- **Database logs**: Check PostgreSQL logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation at `http://localhost:8000/docs`

## 🔮 Future Enhancements

- [ ] AI-powered spending recommendations
- [ ] Advanced analytics and forecasting
- [ ] Mobile app development
- [ ] Integration with banking APIs
- [ ] Real-time notifications
- [ ] Advanced security features

---

**Happy Coding! 🚀**
