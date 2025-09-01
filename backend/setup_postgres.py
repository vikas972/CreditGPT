#!/usr/bin/env python3
"""
PostgreSQL setup script for FinanceGPT
This script helps create the database and user if they don't exist
"""

import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import os
import sys

def create_database():
    """Create database and user if they don't exist"""
    
    # Default PostgreSQL connection parameters
    # You can override these with environment variables
    DB_HOST = os.getenv("POSTGRES_HOST", "localhost")
    DB_PORT = os.getenv("POSTGRES_PORT", "5432")
    DB_USER = os.getenv("POSTGRES_USER", "postgres")
    DB_PASSWORD = os.getenv("POSTGRES_PASSWORD", "password")
    DB_NAME = os.getenv("POSTGRES_DB", "financegpt")
    
    try:
        # Connect to PostgreSQL server (to postgres database)
        print(f"🔌 Connecting to PostgreSQL server at {DB_HOST}:{DB_PORT}...")
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            database="postgres"  # Connect to default postgres database first
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute("SELECT 1 FROM pg_database WHERE datname = %s", (DB_NAME,))
        database_exists = cursor.fetchone()
        
        if not database_exists:
            print(f"🗄️  Creating database '{DB_NAME}'...")
            cursor.execute(f"CREATE DATABASE {DB_NAME}")
            print(f"✅ Database '{DB_NAME}' created successfully")
        else:
            print(f"✅ Database '{DB_NAME}' already exists")
        
        cursor.close()
        conn.close()
        
        # Test connection to the new database
        print(f"🔍 Testing connection to '{DB_NAME}' database...")
        test_conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME
        )
        test_conn.close()
        print(f"✅ Successfully connected to '{DB_NAME}' database")
        
        # Set environment variable for the application
        os.environ["DATABASE_URL"] = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
        print(f"🌐 Database URL set: {os.environ['DATABASE_URL']}")
        
        return True
        
    except psycopg2.OperationalError as e:
        print(f"❌ Connection failed: {e}")
        print("\n🔧 Troubleshooting tips:")
        print("1. Make sure PostgreSQL is running")
        print("2. Check your connection parameters:")
        print(f"   Host: {DB_HOST}")
        print(f"   Port: {DB_PORT}")
        print(f"   User: {DB_USER}")
        print(f"   Password: {DB_PASSWORD}")
        print("3. You can set environment variables:")
        print("   export POSTGRES_HOST=your_host")
        print("   export POSTGRES_PORT=your_port")
        print("   export POSTGRES_USER=your_user")
        print("   export POSTGRES_PASSWORD=your_password")
        print("   export POSTGRES_DB=your_database")
        return False
        
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

def main():
    """Main setup function"""
    print("🚀 PostgreSQL Setup for FinanceGPT")
    print("=" * 50)
    
    if create_database():
        print("\n✅ PostgreSQL setup completed successfully!")
        print("\n📝 Next steps:")
        print("1. Run: python init_db.py")
        print("2. Run: python run_backend.py")
        print("\n💡 You can also set custom database parameters with environment variables:")
        print("   export DATABASE_URL='postgresql://user:pass@host:port/db'")
    else:
        print("\n❌ PostgreSQL setup failed!")
        sys.exit(1)

if __name__ == "__main__":
    main()
