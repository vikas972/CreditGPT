#!/usr/bin/env python3
"""
Simple test script to verify the FinanceGPT API endpoints
"""

import requests
import json
from datetime import datetime

BASE_URL = "http://localhost:8000"

def test_endpoint(endpoint, description):
    """Test an API endpoint and print results"""
    try:
        print(f"\n🔍 Testing: {description}")
        print(f"URL: {BASE_URL}{endpoint}")
        
        response = requests.get(f"{BASE_URL}{endpoint}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Status: {response.status_code}")
            print(f"📊 Response: {len(data) if isinstance(data, list) else 'Object'} items")
            
            # Show sample data for lists
            if isinstance(data, list) and len(data) > 0:
                print(f"📝 Sample item: {json.dumps(data[0], indent=2, default=str)}")
            elif isinstance(data, dict):
                print(f"📝 Response keys: {list(data.keys())}")
                
        else:
            print(f"❌ Failed! Status: {response.status_code}")
            print(f"Error: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print(f"❌ Connection Error: Make sure the backend server is running on {BASE_URL}")
    except Exception as e:
        print(f"❌ Error: {str(e)}")

def main():
    """Run all API tests"""
    print("🚀 FinanceGPT API Test Suite")
    print("=" * 50)
    print(f"Testing API at: {BASE_URL}")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Test basic endpoints
    test_endpoint("/", "Health Check")
    test_endpoint("/api/users", "Get All Users")
    test_endpoint("/api/banks", "Get All Banks")
    test_endpoint("/api/categories", "Get Spending Categories")
    
    # Test user-specific endpoints
    test_endpoint("/api/users/1", "Get User 1 Details")
    test_endpoint("/api/credit-cards?user_id=1", "Get Credit Cards for User 1")
    test_endpoint("/api/transactions?user_id=1&limit=5", "Get Recent Transactions for User 1")
    test_endpoint("/api/dashboard/1", "Get Dashboard for User 1")
    test_endpoint("/api/spending-analysis/1", "Get Spending Analysis for User 1")
    test_endpoint("/api/rewards/1", "Get Rewards for User 1")
    test_endpoint("/api/alerts/1", "Get Alerts for User 1")
    
    # Test filtered endpoints
    test_endpoint("/api/credit-cards", "Get All Credit Cards")
    test_endpoint("/api/transactions?limit=10", "Get Recent Transactions")
    
    print("\n" + "=" * 50)
    print("🏁 API Testing Complete!")
    print("\n💡 Tips:")
    print("- Check the interactive API docs at: http://localhost:8000/docs")
    print("- Use different user IDs (1-10) to see different data")
    print("- Try filtering with query parameters")

if __name__ == "__main__":
    main()
