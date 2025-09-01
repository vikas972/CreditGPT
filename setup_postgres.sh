#!/bin/bash

echo "🚀 Setting up FinanceGPT with PostgreSQL..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are available"

# Start PostgreSQL with Docker Compose
echo "🐳 Starting PostgreSQL with Docker Compose..."
if command -v docker-compose &> /dev/null; then
    docker-compose up -d postgres
else
    docker compose up -d postgres
fi

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 10

# Check if PostgreSQL is running
if ! docker ps | grep -q "financegpt-postgres"; then
    echo "❌ Failed to start PostgreSQL container"
    exit 1
fi

echo "✅ PostgreSQL is running"

# Navigate to backend directory
cd backend

echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

echo "🗄️  Setting up PostgreSQL database..."
python3 setup_postgres.py

if [ $? -ne 0 ]; then
    echo "❌ Failed to setup PostgreSQL database"
    exit 1
fi

echo "✅ PostgreSQL database setup completed"

echo "🗄️  Initializing database with sample data..."
python3 init_db.py

if [ $? -ne 0 ]; then
    echo "❌ Failed to initialize database"
    exit 1
fi

echo "✅ Database initialized with sample data"

echo "🌐 Starting backend server..."
echo "📱 Backend will be available at: http://localhost:8000"
echo "📚 API documentation at: http://localhost:8000/docs"
echo "🗄️  PostgreSQL is running on: localhost:5432"
echo "🔧 pgAdmin is available at: http://localhost:8080 (admin@financegpt.com / admin)"
echo "🔄 Press Ctrl+C to stop the server"

python3 run_backend.py
