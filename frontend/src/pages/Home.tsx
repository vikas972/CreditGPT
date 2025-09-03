import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ContentCard from '@/components/ContentCard';
import { Search, Filter, TrendingUp, Clock, Sparkles, CreditCard, Gift, AlertTriangle, Star, DollarSign } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { apiService, DashboardSummary, SpendingAnalysis } from '../services/api';

const Home: React.FC = () => {
  const { selectedUser } = useUser();
  const [activeCategory, setActiveCategory] = useState('All');
  const [dashboardData, setDashboardData] = useState<DashboardSummary | null>(null);
  const [spendingAnalysis, setSpendingAnalysis] = useState<SpendingAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const categories = ['All', 'Cards', 'Rewards', 'Tips', 'News', 'Compare'];

  useEffect(() => {
    const fetchUserData = async () => {
      if (!selectedUser) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        let dashboard, analysis;
        try {
          [dashboard, analysis] = await Promise.all([
            apiService.getDashboard(selectedUser.id),
            apiService.getSpendingAnalysis(selectedUser.id)
          ]);
        } catch (apiError) {
          console.log('API failed, using mock data:', apiError);
          // Fallback to mock data
          dashboard = {
            summary: {
              total_credit_limit: 500000,
              total_balance: 79350,
              total_available: 420650,
              credit_utilization: 15.9,
              total_rewards: 6926.7
            },
            credit_cards: [
              {
                id: 1,
                name: "SBI SimplyCLICK",
                bank_name: "SBI",
                credit_limit: 200000,
                current_balance: 2458,
                due_date: "2025-09-27",
                rewards: 4636.62
              },
              {
                id: 2,
                name: "ICICI Amazon Pay",
                bank_name: "ICICI Bank",
                credit_limit: 300000,
                current_balance: 76892,
                due_date: "2025-09-27",
                rewards: 2290.08
              }
            ],
            recent_transactions: [],
            alerts: [
              {
                id: 1,
                type: "warning",
                title: "Bill Due Reminder",
                message: "Your credit card bill is due in 10 days. Please make the payment to avoid late fees.",
                priority: "high"
              },
              {
                id: 2,
                type: "success",
                title: "Rewards Earned",
                message: "Congratulations! You've earned ₹10389.70 in rewards this month.",
                priority: "medium"
              }
            ]
          };
          
          analysis = {
            category_breakdown: [
              { amount: 66218, count: 12, color: "#10B981", icon: "Coffee", percentage: 19.1 },
              { amount: 36319, count: 9, color: "#6B7280", icon: "MoreHorizontal", percentage: 10.5 },
              { amount: 37706, count: 8, color: "#F59E0B", icon: "Plane", percentage: 10.9 }
            ],
            monthly_trends: [],
            total_spending: 346335,
            total_transactions: 71
          };
        }

        setDashboardData(dashboard);
        setSpendingAnalysis(analysis);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user data';
        setError(errorMessage);
        console.error('Error fetching user data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [selectedUser]);
  
  const featuredContent = [
    {
      id: 1,
      title: 'Top 5 Credit Cards for Online Shopping in 2024',
      description: 'Discover the best credit cards that offer maximum cashback and rewards for your online purchases.',
      category: 'Cards',
      duration: '5 min',
      likes: 2456,
      views: 15234,
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
      author: { name: 'Credit Expert', avatar: 'https://i.pravatar.cc/150?img=1' }
    },
    {
      id: 2,
      title: 'How to Maximize Your Credit Card Rewards',
      description: 'Learn smart strategies to earn more points, cashback, and miles from your credit cards.',
      category: 'Tips',
      duration: '8 min',
      likes: 3821,
      views: 28456,
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      author: { name: 'Rewards Guru', avatar: 'https://i.pravatar.cc/150?img=2' }
    },
    {
      id: 3,
      title: 'Credit Score Improvement Guide',
      description: 'Essential tips and tricks to boost your credit score and qualify for better cards.',
      category: 'Tips',
      duration: '6 min',
      likes: 1892,
      views: 12567,
      imageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
      author: { name: 'Credit Advisor', avatar: 'https://i.pravatar.cc/150?img=3' }
    },
    {
      id: 4,
      title: 'Travel Credit Cards: Miles vs Cashback',
      description: 'Compare travel credit cards and find out which type of rewards suits your lifestyle best.',
      category: 'Compare',
      duration: '7 min',
      likes: 2134,
      views: 18923,
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      author: { name: 'Travel Expert', avatar: 'https://i.pravatar.cc/150?img=4' }
    }
  ];

  const trendingContent = [
    {
      id: 5,
      title: 'New HDFC Regalia Benefits Announced',
      description: 'Latest updates on HDFC Regalia credit card benefits and features',
      category: 'News',
      duration: '3 min',
      likes: 986,
      views: 8234,
      imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
      author: { name: 'Card News', avatar: 'https://i.pravatar.cc/150?img=5' }
    },
    {
      id: 6,
      title: 'Best Credit Cards for Students',
      description: 'Top credit card options for students with no credit history',
      category: 'Cards',
      duration: '4 min',
      likes: 1245,
      views: 9876,
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      author: { name: 'Student Finance', avatar: 'https://i.pravatar.cc/150?img=6' }
    }
  ];

  // Dynamic quick stats based on user data
  const quickStats = [
    { 
      label: 'Total Cards', 
      value: dashboardData?.credit_cards?.length?.toString() || '0', 
      icon: CreditCard, 
      color: 'text-blue-600' 
    },
    { 
      label: 'Total Rewards', 
      value: `₹${(dashboardData?.summary?.total_rewards || 0).toLocaleString()}`, 
      icon: Gift, 
      color: 'text-green-600' 
    },
    { 
      label: 'Credit Score', 
      value: selectedUser?.credit_score?.toString() || 'N/A', 
      icon: Star, 
      color: 'text-yellow-600' 
    },
    { 
      label: 'Total Spent', 
      value: `₹${(dashboardData?.summary?.total_balance || 0).toLocaleString()}`, 
      icon: DollarSign, 
      color: 'text-purple-600' 
    },
  ];

  // Dynamic alerts based on user data
  const alerts = (dashboardData?.alerts || []).map(alert => ({
    type: alert.type,
    message: alert.message,
    icon: alert.type === 'warning' ? AlertTriangle : alert.type === 'success' ? Gift : CreditCard
  }));

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-bold mb-2">Loading Home</h2>
          <p className="text-muted-foreground">Please wait while we fetch your data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Error Loading Home</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search credit cards, tips, or news..." 
                className="pl-10 pr-4 h-10 bg-muted/50"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Category Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'gradient' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Hero Section */}
        <section className="mb-8 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                Welcome back, {selectedUser?.name || 'User'}!
              </h1>
              <p className="opacity-90">
                {selectedUser ? 
                  `Manage your ${dashboardData?.credit_cards?.length || 0} credit cards with AI-powered insights` :
                  'Discover, compare, and manage your credit cards with AI-powered insights'
                }
              </p>
            </div>
            <CreditCard className="w-12 h-12 opacity-50" />
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => {
              const colorClasses = [
                'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200',
                'bg-gradient-to-br from-green-50 to-green-100 border-green-200',
                'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200',
                'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200'
              ];
              const iconBgClasses = [
                'bg-blue-500',
                'bg-green-500',
                'bg-yellow-500',
                'bg-purple-500'
              ];
              
              return (
                <Card key={index} className={`${colorClasses[index]} hover:shadow-lg transition-all duration-300`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${iconBgClasses[index]}`}>
                        <stat.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-xs text-gray-600">{stat.label}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Alerts */}
        {alerts.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-amber-100 rounded-full">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Your Alerts</h2>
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
        )}

        {/* User's Credit Cards Section */}
        {dashboardData?.credit_cards && dashboardData.credit_cards.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-100 rounded-full">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Your Credit Cards</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashboardData.credit_cards.slice(0, 3).map((card) => (
                <Card key={card.id} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                  <CardHeader className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-t-lg">
                    <CardTitle className="text-lg font-bold">{card.name}</CardTitle>
                    <CardDescription className="text-indigo-100">{card.bank_name}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Credit Limit</span>
                        <span className="font-semibold text-gray-800">₹{card.credit_limit.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Used</span>
                        <span className="font-semibold text-gray-800">₹{card.current_balance.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rewards</span>
                        <span className="font-semibold text-green-600">₹{card.rewards.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Trending Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trendingContent.map((content) => (
              <ContentCard key={content.id} {...content} variant="compact" />
            ))}
          </div>
        </section>

        {/* Featured Content Grid */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Today's Featured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredContent.map((content) => (
              <ContentCard key={content.id} {...content} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;