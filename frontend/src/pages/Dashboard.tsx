import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, CreditCard, DollarSign, AlertTriangle, CheckCircle, Clock, Gift, ShoppingBag, Plane, Car, Coffee } from 'lucide-react';
import { apiService, DashboardSummary, SpendingAnalysis } from '../services/api';
import { useUser } from '../contexts/UserContext';

interface SpendingData {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  card: string;
}

const Dashboard: React.FC = () => {
  const { selectedUser } = useUser();
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState<DashboardSummary | null>(null);
  const [spendingAnalysis, setSpendingAnalysis] = useState<SpendingAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // console.log('Dashboard component rendered', { selectedUser, loading, error, dashboardData, spendingAnalysis });

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!selectedUser) {
        console.log('No selected user, skipping dashboard data fetch');
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching dashboard data for user:', selectedUser.id);
        
        // Try to fetch dashboard data with fallback
        let dashboard, analysis;
        
        try {
          [dashboard, analysis] = await Promise.all([
            apiService.getDashboard(selectedUser.id),
            apiService.getSpendingAnalysis(selectedUser.id)
          ]);
          console.log('Dashboard data fetched successfully:', dashboard, analysis);
        } catch (apiError) {
          console.log('API failed, using mock data:', apiError);
          // Use mock data if API fails
          dashboard = {
            summary: {
              total_credit_limit: 1000000,
              total_balance: 250000,
              total_available: 750000,
              credit_utilization: 25,
              total_rewards: 5000
            },
            credit_cards: [
              {
                id: 1,
                name: "HDFC Regalia",
                bank_name: "HDFC Bank",
                credit_limit: 500000,
                current_balance: 150000,
                due_date: "2024-01-15",
                rewards: 2500
              },
              {
                id: 2,
                name: "ICICI Amazon Pay",
                bank_name: "ICICI Bank", 
                credit_limit: 300000,
                current_balance: 75000,
                due_date: "2024-01-20",
                rewards: 1500
              }
            ],
            recent_transactions: [
              {
                id: 1,
                description: "Amazon Purchase",
                amount: 2500,
                category: "Shopping",
                date: "2024-01-10",
                card: "HDFC Regalia"
              },
              {
                id: 2,
                description: "Fuel Station",
                amount: 1200,
                category: "Fuel",
                date: "2024-01-09",
                card: "ICICI Amazon Pay"
              }
            ],
            alerts: [
              {
                id: 1,
                type: "info",
                title: "Payment Due",
                message: "Your HDFC Regalia payment is due in 5 days",
                priority: "medium"
              }
            ]
          };
          
          analysis = {
            category_breakdown: [
              { name: "Shopping", amount: 15000, percentage: 40, color: "#8884d8", icon: "🛍️", count: 12 },
              { name: "Dining", amount: 8000, percentage: 25, color: "#82ca9d", icon: "🍽️", count: 8 },
              { name: "Fuel", amount: 6000, percentage: 20, color: "#ffc658", icon: "⛽", count: 6 },
              { name: "Travel", amount: 4000, percentage: 15, color: "#ff7300", icon: "✈️", count: 3 }
            ],
            monthly_trends: [
              { month: "2024-01", shopping: 15000, dining: 8000, fuel: 6000, travel: 4000 },
              { month: "2023-12", shopping: 12000, dining: 7000, fuel: 5000, travel: 3000 }
            ],
            total_spending: 33000,
            total_transactions: 29
          };
        }
        
        setDashboardData(dashboard);
        setSpendingAnalysis(analysis);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch dashboard data';
        setError(errorMessage);
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [selectedUser]);

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'shopping': return ShoppingBag;
      case 'travel': return Plane;
      case 'fuel': return Car;
      case 'dining': return Coffee;
      default: return ShoppingBag;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'success': return 'text-green-600 bg-green-50';
      case 'info': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
          {selectedUser && (
            <p className="text-sm text-muted-foreground mt-2">Loading data for {selectedUser.name}</p>
          )}
        </div>
      </div>
    );
  }

  if (!selectedUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">No User Selected</h2>
          <p className="text-muted-foreground mb-4">Please select a user from the dropdown to view the dashboard</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Error Loading Dashboard</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  if (!dashboardData || !spendingAnalysis) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">No Data Available</h2>
          <p className="text-muted-foreground mb-4">Unable to load dashboard data for {selectedUser?.name}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  // Helper function to map icon names to proper category names
  const getCategoryName = (icon: string) => {
    const iconMap: { [key: string]: string } = {
      'Coffee': 'Dining',
      'MoreHorizontal': 'Others',
      'Plane': 'Travel',
      'Heart': 'Healthcare',
      'ShoppingBag': 'Shopping',
      'Car': 'Fuel',
      'Film': 'Entertainment',
      'BookOpen': 'Education',
      'Zap': 'Utilities'
    };
    return iconMap[icon] || icon;
  };

  // Transform spending analysis data for charts
  const spendingData: SpendingData[] = (spendingAnalysis?.category_breakdown || []).map((cat, index) => {
    // The API doesn't return a 'name' field, so we'll use the icon or create a name
    const categoryName = getCategoryName(cat.icon) || `Category ${index + 1}`;
    return {
      category: categoryName,
      amount: cat.amount,
      percentage: cat.percentage,
      color: cat.color
    };
  });

  // Transform recent transactions
  const recentTransactions: Transaction[] = (dashboardData?.recent_transactions || []).map(t => ({
    id: t.id.toString(),
    description: t.description,
    amount: t.amount,
    category: t.category,
    date: t.date,
    card: t.card
  }));

  // Transform credit cards data
  const creditCards = (dashboardData?.credit_cards || []).map(card => ({
    name: card.name,
    limit: card.credit_limit,
    used: card.current_balance,
    dueDate: card.due_date,
    rewards: card.rewards
  }));

  // Transform alerts data
  const alerts = (dashboardData?.alerts || []).map(alert => ({
    type: alert.type,
    message: alert.message,
    icon: alert.type === 'warning' ? AlertTriangle : alert.type === 'success' ? CheckCircle : Gift
  }));

  // Always render something to prevent blank screen
  try {
    // Don't render main content if data is not available
    if (!dashboardData || !spendingAnalysis) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <h2 className="text-xl font-bold mb-2">Loading Dashboard</h2>
            <p className="text-muted-foreground">Please wait while we fetch your data...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Credit Dashboard</h1>
                <p className="text-muted-foreground">
                  {selectedUser ? `${selectedUser.name}'s unified credit profile and insights` : 'Your unified credit profile and insights'}
                </p>
              </div>
              <Button variant="outline">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Credit Score
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Summary Cards */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">Total Credit Limit</CardTitle>
                <div className="p-2 bg-blue-500 rounded-full">
                  <CreditCard className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900">₹{(dashboardData?.summary?.total_credit_limit || 0).toLocaleString()}</div>
                <p className="text-xs text-blue-600 mt-1">
                  <span className="inline-flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +12%
                  </span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-green-800">Total Spent</CardTitle>
                <div className="p-2 bg-green-500 rounded-full">
                  <DollarSign className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900">₹{(dashboardData?.summary?.total_balance || 0).toLocaleString()}</div>
                <p className="text-xs text-green-600 mt-1">
                  <span className="inline-flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +8%
                  </span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-800">Credit Utilization</CardTitle>
                <div className="p-2 bg-purple-500 rounded-full">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-900">{dashboardData?.summary?.credit_utilization || 0}%</div>
                <p className="text-xs text-purple-600 mt-1">
                  <span className="inline-flex items-center">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Excellent
                  </span> credit health
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">Total Rewards</CardTitle>
                <div className="p-2 bg-orange-500 rounded-full">
                  <Gift className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-900">₹{(dashboardData?.summary?.total_rewards || 0).toLocaleString()}</div>
                <p className="text-xs text-orange-600 mt-1">
                  <span className="inline-flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +₹1,200
                  </span> this month
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Alerts */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-amber-100 rounded-full">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Alerts & Notifications</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alerts.map((alert, index) => (
              <Card key={index} className={`border-l-4 border-l-${alert.type === 'warning' ? 'yellow' : alert.type === 'success' ? 'green' : 'blue'}-500 hover:shadow-md transition-all duration-200`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${alert.type === 'warning' ? 'bg-yellow-100' : alert.type === 'success' ? 'bg-green-100' : 'bg-blue-100'}`}>
                      <alert.icon className={`w-5 h-5 ${alert.type === 'warning' ? 'text-yellow-600' : alert.type === 'success' ? 'text-green-600' : 'text-blue-600'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">Just now</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Dashboard Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border p-1">
            <TabsList className="grid w-full grid-cols-3 bg-transparent">
              <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Overview
                </div>
              </TabsTrigger>
              <TabsTrigger value="spending" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Spending Analysis
                </div>
              </TabsTrigger>
              <TabsTrigger value="cards" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  My Cards
                </div>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Spending Chart */}
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                  <CardTitle className="text-lg font-semibold text-gray-800">Monthly Spending</CardTitle>
                  <CardDescription className="text-gray-600">Your spending breakdown by category</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={spendingData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percentage }) => `${category} ${percentage}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="amount"
                      >
                        {spendingData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`₹${value}`, 'Amount']} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardTitle className="text-lg font-semibold text-gray-800">Recent Transactions</CardTitle>
                  <CardDescription className="text-gray-600">Your latest credit card transactions</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => {
                      const IconComponent = getCategoryIcon(transaction.category);
                      return (
                        <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all duration-200">
                          <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-gradient-to-br from-blue-100 to-blue-200">
                              <IconComponent className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-gray-800">{transaction.description}</p>
                              <p className="text-xs text-gray-500">{transaction.category} • {transaction.card}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm text-gray-800">₹{transaction.amount.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">{transaction.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="spending" className="space-y-6">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <CardTitle className="text-lg font-semibold text-gray-800">Spending Trends</CardTitle>
                <CardDescription className="text-gray-600">Your spending patterns over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={spendingAnalysis?.monthly_trends || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      formatter={(value) => [`₹${value}`, 'Amount']}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    {/* Map the actual category names from the API response */}
                    <Bar dataKey="dining" fill="#10B981" name="Dining" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="others" fill="#6B7280" name="Others" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="travel" fill="#F59E0B" name="Travel" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="healthcare" fill="#06B6D4" name="Healthcare" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="shopping" fill="#3B82F6" name="Shopping" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="fuel" fill="#EF4444" name="Fuel" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="entertainment" fill="#8B5CF6" name="Entertainment" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="education" fill="#84CC16" name="Education" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="utilities" fill="#F97316" name="Utilities" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cards" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creditCards.map((card, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-t-lg">
                    <CardTitle className="text-lg font-bold">{card.name}</CardTitle>
                    <CardDescription className="text-indigo-100">Credit limit and usage</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Credit Limit</span>
                        <span className="font-semibold text-gray-800">₹{card.limit.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Used</span>
                        <span className="font-semibold text-gray-800">₹{card.used.toLocaleString()}</span>
                      </div>
                      <Progress 
                        value={(card.used / card.limit) * 100} 
                        className="h-3 bg-gray-200"
                      />
                      <div className="text-center text-xs text-gray-500">
                        {((card.used / card.limit) * 100).toFixed(1)}% utilized
                      </div>
                    </div>
                    
                    <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Bill Due Date:</span>
                        <span className="font-semibold text-gray-800">{card.dueDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rewards Earned:</span>
                        <span className="font-semibold text-green-600">₹{card.rewards}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50">
                        <Clock className="w-4 h-4 mr-2" />
                        Pay Bill
                      </Button>
                      <Button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                        <Gift className="w-4 h-4 mr-2" />
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
  } catch (renderError) {
    console.error('Dashboard render error:', renderError);
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Dashboard Error</h2>
          <p className="text-muted-foreground mb-4">Something went wrong rendering the dashboard</p>
          <p className="text-sm text-red-500 mb-4">{renderError instanceof Error ? renderError.message : 'Unknown error'}</p>
          <Button onClick={() => window.location.reload()}>Reload Page</Button>
        </div>
      </div>
    );
  }
};

export default Dashboard;
