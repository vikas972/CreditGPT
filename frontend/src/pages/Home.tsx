import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ContentCard from '@/components/ContentCard';
import { Search, Filter, TrendingUp, Clock, Sparkles, CreditCard, Gift, AlertTriangle, Star, DollarSign } from 'lucide-react';

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Cards', 'Rewards', 'Tips', 'News', 'Compare'];
  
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

  const quickStats = [
    { label: 'Total Cards', value: '4', icon: CreditCard, color: 'text-blue-600' },
    { label: 'Monthly Rewards', value: '₹2,500', icon: Gift, color: 'text-green-600' },
    { label: 'Credit Score', value: '780', icon: Star, color: 'text-yellow-600' },
    { label: 'Total Spent', value: '₹45,000', icon: DollarSign, color: 'text-purple-600' },
  ];

  const alerts = [
    { type: 'warning', message: 'HDFC Regalia bill due in 5 days', icon: AlertTriangle },
    { type: 'success', message: 'Earned ₹500 cashback this week', icon: Gift },
    { type: 'info', message: 'New card offer available for you', icon: CreditCard },
  ];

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
        <section className="mb-8 bg-gradient-primary rounded-2xl p-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Your Credit Card Journey Starts Here</h1>
              <p className="opacity-90">Discover, compare, and manage your credit cards with AI-powered insights</p>
            </div>
            <CreditCard className="w-12 h-12 opacity-50" />
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full bg-muted`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Alerts */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alerts.map((alert, index) => (
              <Card key={index} className={`border-l-4 border-l-${alert.type === 'warning' ? 'yellow' : alert.type === 'success' ? 'green' : 'blue'}-500`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <alert.icon className={`w-5 h-5 ${
                      alert.type === 'warning' ? 'text-yellow-600' : 
                      alert.type === 'success' ? 'text-green-600' : 'text-blue-600'
                    }`} />
                    <p className="text-sm font-medium">{alert.message}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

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