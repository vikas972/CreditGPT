// API service for FinanceGPT backend
const API_BASE_URL = 'http://localhost:8000/api';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  credit_score: number;
  annual_income: number;
  occupation: string;
  date_of_birth?: string;
  pan_number?: string;
  aadhaar_number?: string;
  address?: string;
  member_since?: string;
}

export interface CreditCard {
  id: number;
  name: string;
  bank_name: string;
  type: string;
  annual_fee: number;
  interest_rate: number;
  credit_limit: number;
  current_balance: number;
  rating: number;
  is_recommended: boolean;
  image_url?: string;
  user_name: string;
}

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  category: {
    id: number;
    name: string;
    color: string;
    icon: string;
  };
  transaction_date: string;
  merchant: string;
  location: string;
  credit_card: {
    id: number;
    name: string;
    bank_name: string;
  };
  user_name: string;
}

export interface SpendingCategory {
  id: number;
  name: string;
  color: string;
  icon: string;
}

export interface Bank {
  id: number;
  name: string;
  logo_url?: string;
  website?: string;
  customer_care?: string;
}

export interface Reward {
  id: number;
  type: string;
  amount: number;
  description: string;
  earned_date: string;
  expiry_date?: string;
  is_redeemed: boolean;
  credit_card_name: string;
}

export interface Alert {
  id: number;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  priority: string;
  created_at: string;
}

export interface DashboardSummary {
  summary: {
    total_credit_limit: number;
    total_balance: number;
    total_available: number;
    credit_utilization: number;
    total_rewards: number;
  };
  credit_cards: Array<{
    id: number;
    name: string;
    bank_name: string;
    credit_limit: number;
    current_balance: number;
    due_date: string;
    rewards: number;
  }>;
  recent_transactions: Array<{
    id: number;
    description: string;
    amount: number;
    category: string;
    date: string;
    card: string;
  }>;
  alerts: Array<{
    id: number;
    type: string;
    title: string;
    message: string;
    priority: string;
  }>;
}

export interface SpendingAnalysis {
  category_breakdown: Array<{
    name: string;
    amount: number;
    percentage: number;
    color: string;
    icon: string;
    count: number;
  }>;
  monthly_trends: Array<{
    month: string;
    [key: string]: number | string;
  }>;
  total_spending: number;
  total_transactions: number;
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    // Only set Content-Type for requests with body
    const headers: Record<string, string> = {};
    if (options?.body) {
      headers['Content-Type'] = 'application/json';
    }
    
    console.log('API Request:', { url, headers, options });
    
    try {
      const response = await fetch(url, {
        headers,
        ...options,
      });

      console.log('API Response:', { 
        status: response.status, 
        statusText: response.statusText,
        headers: [...response.headers.entries()]
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      console.log('API Success:', data);
      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // User endpoints
  async getUsers(): Promise<User[]> {
    return this.request<User[]>('/users');
  }

  async getUser(userId: number): Promise<User> {
    return this.request<User>(`/users/${userId}`);
  }

  // Credit Card endpoints
  async getCreditCards(userId?: number, bankId?: number): Promise<CreditCard[]> {
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (bankId) params.append('bank_id', bankId.toString());
    
    const queryString = params.toString();
    const endpoint = `/credit-cards${queryString ? `?${queryString}` : ''}`;
    return this.request<CreditCard[]>(endpoint);
  }

  async getCreditCard(cardId: number): Promise<CreditCard> {
    return this.request<CreditCard>(`/credit-cards/${cardId}`);
  }

  // Transaction endpoints
  async getTransactions(params?: {
    userId?: number;
    cardId?: number;
    categoryId?: number;
    startDate?: string;
    endDate?: string;
    limit?: number;
  }): Promise<Transaction[]> {
    const searchParams = new URLSearchParams();
    if (params?.userId) searchParams.append('user_id', params.userId.toString());
    if (params?.cardId) searchParams.append('card_id', params.cardId.toString());
    if (params?.categoryId) searchParams.append('category_id', params.categoryId.toString());
    if (params?.startDate) searchParams.append('start_date', params.startDate);
    if (params?.endDate) searchParams.append('end_date', params.endDate);
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    
    const queryString = searchParams.toString();
    const endpoint = `/transactions${queryString ? `?${queryString}` : ''}`;
    return this.request<Transaction[]>(endpoint);
  }

  // Spending analysis
  async getSpendingAnalysis(userId: number): Promise<SpendingAnalysis> {
    return this.request<SpendingAnalysis>(`/spending-analysis/${userId}`);
  }

  // Dashboard
  async getDashboard(userId: number): Promise<DashboardSummary> {
    return this.request<DashboardSummary>(`/dashboard/${userId}`);
  }

  // Supporting data
  async getBanks(): Promise<Bank[]> {
    return this.request<Bank[]>('/banks');
  }

  async getCategories(): Promise<SpendingCategory[]> {
    return this.request<SpendingCategory[]>('/categories');
  }

  async getRewards(userId: number): Promise<Reward[]> {
    return this.request<Reward[]>(`/rewards/${userId}`);
  }

  async getAlerts(userId: number): Promise<Alert[]> {
    return this.request<Alert[]>(`/alerts/${userId}`);
  }

  async markAlertRead(alertId: number): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/alerts/${alertId}/read`, {
      method: 'PUT',
    });
  }
}

export const apiService = new ApiService();
export default apiService;
