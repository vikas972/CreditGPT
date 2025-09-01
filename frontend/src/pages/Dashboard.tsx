import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, CreditCard, DollarSign, AlertTriangle, CheckCircle, Clock, Gift, ShoppingBag, Plane, Car, Coffee } from 'lucide-react';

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
  const [activeTab, setActiveTab] = useState('overview');

  const spendingData: SpendingData[] = [
    { category: 'Shopping', amount: 45000, percentage: 35, color: '#3B82F6' },
    { category: 'Dining', amount: 25000, percentage: 20, color: '#10B981' },
    { category: 'Travel', amount: 30000, percentage: 23, color: '#F59E0B' },
    { category: 'Fuel', amount: 15000, percentage: 12, color: '#EF4444' },
    { category: 'Others', amount: 10000, percentage: 10, color: '#8B5CF6' },
  ];

  const recentTransactions: Transaction[] = [
    { id: '1', description: 'Amazon.in', amount: 2500, category: 'Shopping', date: '2024-01-15', card: 'HDFC Regalia' },
    { id: '2', description: 'Starbucks', amount: 450, category: 'Dining', date: '2024-01-14', card: 'ICICI Amazon Pay' },
    { id: '3', description: 'Indian Oil', amount: 2000, category: 'Fuel', date: '2024-01-13', card: 'SBI SimplyCLICK' },
    { id: '4', description: 'BookMyShow', amount: 800, category: 'Entertainment', date: '2024-01-12', card: 'Axis Flipkart' },
    { id: '5', description: 'Swiggy', amount: 650, category: 'Dining', date: '2024-01-11', card: 'HDFC Regalia' },
  ];

  const creditCards = [
    { name: 'HDFC Regalia', limit: 500000, used: 125000, dueDate: '2024-01-25', rewards: 2500 },
    { name: 'ICICI Amazon Pay', limit: 300000, used: 75000, dueDate: '2024-01-28', rewards: 1800 },
    { name: 'SBI SimplyCLICK', limit: 200000, used: 45000, dueDate: '2024-01-30', rewards: 1200 },
  ];

  const alerts = [
    { type: 'warning', message: 'HDFC Regalia bill due in 10 days', icon: AlertTriangle },
    { type: 'success', message: 'Earned ₹500 cashback this month', icon: CheckCircle },
    { type: 'info', message: 'New card offer available for you', icon: Gift },
  ];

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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Credit Dashboard</h1>
              <p className="text-muted-foreground">Your unified credit profile and insights</p>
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
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Credit Limit</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹10,00,000</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+12%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹2,45,000</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-red-600">+8%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Credit Utilization</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.5%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">Good</span> credit health
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Rewards</CardTitle>
                <Gift className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹5,500</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+₹1,200</span> this month
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Alerts */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Alerts & Notifications</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alerts.map((alert, index) => (
              <Card key={index} className={`border-l-4 border-l-${alert.type === 'warning' ? 'yellow' : alert.type === 'success' ? 'green' : 'blue'}-500`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <alert.icon className={`w-5 h-5 ${getAlertColor(alert.type)}`} />
                    <p className="text-sm font-medium">{alert.message}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Dashboard Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="spending">Spending Analysis</TabsTrigger>
            <TabsTrigger value="cards">My Cards</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Spending Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Spending</CardTitle>
                  <CardDescription>Your spending breakdown by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={spendingData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percentage }) => `${category} ${percentage}%`}
                        outerRadius={80}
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
              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Your latest credit card transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => {
                      const IconComponent = getCategoryIcon(transaction.category);
                      return (
                        <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-muted">
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{transaction.description}</p>
                              <p className="text-xs text-muted-foreground">{transaction.category} • {transaction.card}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-sm">₹{transaction.amount}</p>
                            <p className="text-xs text-muted-foreground">{transaction.date}</p>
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
            <Card>
              <CardHeader>
                <CardTitle>Spending Trends</CardTitle>
                <CardDescription>Your spending patterns over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={[
                    { month: 'Aug', shopping: 40000, dining: 20000, travel: 25000, fuel: 12000 },
                    { month: 'Sep', shopping: 35000, dining: 22000, travel: 30000, fuel: 15000 },
                    { month: 'Oct', shopping: 42000, dining: 18000, travel: 28000, fuel: 13000 },
                    { month: 'Nov', shopping: 38000, dining: 25000, travel: 32000, fuel: 14000 },
                    { month: 'Dec', shopping: 45000, dining: 30000, travel: 35000, fuel: 16000 },
                    { month: 'Jan', shopping: 45000, dining: 25000, travel: 30000, fuel: 15000 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value}`, 'Amount']} />
                    <Bar dataKey="shopping" fill="#3B82F6" name="Shopping" />
                    <Bar dataKey="dining" fill="#10B981" name="Dining" />
                    <Bar dataKey="travel" fill="#F59E0B" name="Travel" />
                    <Bar dataKey="fuel" fill="#EF4444" name="Fuel" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cards" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creditCards.map((card, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{card.name}</CardTitle>
                    <CardDescription>Credit limit and usage</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Credit Limit</span>
                        <span>₹{card.limit.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Used</span>
                        <span>₹{card.used.toLocaleString()}</span>
                      </div>
                      <Progress value={(card.used / card.limit) * 100} className="h-2" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Bill Due Date:</span>
                        <span className="font-medium">{card.dueDate}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Rewards Earned:</span>
                        <span className="font-medium text-green-600">₹{card.rewards}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Clock className="w-4 h-4 mr-2" />
                        Pay Bill
                      </Button>
                      <Button className="flex-1">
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
};

export default Dashboard;
