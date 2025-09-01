import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Gift, Clock, TrendingUp, CreditCard, ShoppingBag, Plane, Car, Coffee, Star, AlertTriangle, CheckCircle } from 'lucide-react';

interface Reward {
  id: string;
  type: 'cashback' | 'points' | 'miles' | 'vouchers';
  amount: number;
  currency?: string;
  description: string;
  card: string;
  expiryDate?: string;
  status: 'active' | 'expired' | 'redeemed';
  category: string;
}

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  category: string;
  card: string;
  isActive: boolean;
}

const Rewards: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const rewards: Reward[] = [
    {
      id: '1',
      type: 'cashback',
      amount: 2500,
      currency: '₹',
      description: 'Amazon Pay Cashback',
      card: 'ICICI Amazon Pay',
      expiryDate: '2024-03-15',
      status: 'active',
      category: 'Shopping'
    },
    {
      id: '2',
      type: 'points',
      amount: 12500,
      description: 'HDFC Regalia Points',
      card: 'HDFC Regalia',
      expiryDate: '2024-06-20',
      status: 'active',
      category: 'Travel'
    },
    {
      id: '3',
      type: 'miles',
      amount: 8500,
      description: 'Air India Miles',
      card: 'HDFC Regalia',
      expiryDate: '2024-12-31',
      status: 'active',
      category: 'Travel'
    },
    {
      id: '4',
      type: 'vouchers',
      amount: 1000,
      currency: '₹',
      description: 'Flipkart Gift Voucher',
      card: 'Axis Flipkart',
      expiryDate: '2024-02-28',
      status: 'active',
      category: 'Shopping'
    },
    {
      id: '5',
      type: 'cashback',
      amount: 500,
      currency: '₹',
      description: 'Fuel Cashback',
      card: 'SBI SimplyCLICK',
      expiryDate: '2024-01-31',
      status: 'expired',
      category: 'Fuel'
    }
  ];

  const offers: Offer[] = [
    {
      id: '1',
      title: '20% off on Swiggy',
      description: 'Get 20% instant discount on Swiggy orders',
      discount: '20%',
      validUntil: '2024-01-31',
      category: 'Food',
      card: 'HDFC Regalia',
      isActive: true
    },
    {
      id: '2',
      title: '10% off on Amazon',
      description: 'Instant discount on Amazon purchases',
      discount: '10%',
      validUntil: '2024-02-15',
      category: 'Shopping',
      card: 'ICICI Amazon Pay',
      isActive: true
    },
    {
      id: '3',
      title: '5% cashback on fuel',
      description: 'Extra cashback on fuel purchases',
      discount: '5%',
      validUntil: '2024-03-01',
      category: 'Fuel',
      card: 'SBI SimplyCLICK',
      isActive: true
    },
    {
      id: '4',
      title: 'Free movie tickets',
      description: 'Buy 1 get 1 free on movie tickets',
      discount: 'BOGO',
      validUntil: '2024-02-28',
      category: 'Entertainment',
      card: 'Axis Flipkart',
      isActive: false
    }
  ];

  const cards = ['All Cards', 'HDFC Regalia', 'ICICI Amazon Pay', 'SBI SimplyCLICK', 'Axis Flipkart'];
  const categories = ['All Categories', 'Shopping', 'Travel', 'Fuel', 'Food', 'Entertainment'];

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'cashback': return Gift;
      case 'points': return Star;
      case 'miles': return Plane;
      case 'vouchers': return ShoppingBag;
      default: return Gift;
    }
  };

  const getRewardColor = (type: string) => {
    switch (type) {
      case 'cashback': return 'text-green-600 bg-green-50';
      case 'points': return 'text-blue-600 bg-blue-50';
      case 'miles': return 'text-purple-600 bg-purple-50';
      case 'vouchers': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'expired': return 'text-red-600 bg-red-50';
      case 'redeemed': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredRewards = rewards.filter(reward => {
    const matchesCard = selectedCard === 'all' || reward.card === selectedCard;
    const matchesCategory = selectedCategory === 'all' || reward.category === selectedCategory;
    return matchesCard && matchesCategory;
  });

  const filteredOffers = offers.filter(offer => {
    const matchesCard = selectedCard === 'all' || offer.card === selectedCard;
    const matchesCategory = selectedCategory === 'all' || offer.category === selectedCategory;
    return matchesCard && matchesCategory;
  });

  const totalRewards = rewards.reduce((sum, reward) => {
    if (reward.status === 'active') {
      return sum + reward.amount;
    }
    return sum;
  }, 0);

  const expiringRewards = rewards.filter(reward => {
    if (reward.status !== 'active') return false;
    const expiryDate = new Date(reward.expiryDate || '');
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Rewards & Benefits</h1>
              <p className="text-muted-foreground">Track and redeem your credit card rewards</p>
            </div>
            <Button>
              <Gift className="w-4 h-4 mr-2" />
              Redeem All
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
                <CardTitle className="text-sm font-medium">Total Rewards</CardTitle>
                <Gift className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{totalRewards.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+₹1,200</span> this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{offers.filter(o => o.isActive).length}</div>
                <p className="text-xs text-muted-foreground">
                  Available for redemption
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{expiringRewards.length}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-red-600">Within 30 days</span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹1,200</div>
                <p className="text-xs text-muted-foreground">
                  Rewards earned
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-4 items-center">
            <Select value={selectedCard} onValueChange={setSelectedCard}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Card" />
              </SelectTrigger>
              <SelectContent>
                {cards.map((card) => (
                  <SelectItem key={card} value={card === 'All Cards' ? 'all' : card}>
                    {card}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category === 'All Categories' ? 'all' : category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* Main Content Tabs */}
        <Tabs defaultValue="rewards" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="rewards">My Rewards</TabsTrigger>
            <TabsTrigger value="offers">Active Offers</TabsTrigger>
          </TabsList>

          <TabsContent value="rewards" className="space-y-6">
            {/* Expiring Rewards Alert */}
            {expiringRewards.length > 0 && (
              <Card className="border-l-4 border-l-red-500">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <div>
                      <p className="font-medium text-sm">Rewards Expiring Soon</p>
                      <p className="text-xs text-muted-foreground">
                        {expiringRewards.length} rewards will expire within 30 days
                      </p>
                    </div>
                    <Button size="sm" className="ml-auto">
                      Redeem Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Rewards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRewards.map((reward) => {
                const IconComponent = getRewardIcon(reward.type);
                const daysUntilExpiry = reward.expiryDate ? 
                  Math.ceil((new Date(reward.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 
                  null;

                return (
                  <Card key={reward.id} className="relative">
                    {reward.status === 'expired' && (
                      <div className="absolute inset-0 bg-black/10 rounded-lg flex items-center justify-center">
                        <Badge variant="destructive">Expired</Badge>
                      </div>
                    )}
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${getRewardColor(reward.type)}`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{reward.description}</CardTitle>
                            <CardDescription>{reward.card}</CardDescription>
                          </div>
                        </div>
                        <Badge className={getStatusColor(reward.status)}>
                          {reward.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Amount:</span>
                          <span className="text-xl font-bold text-green-600">
                            {reward.currency || ''}{reward.amount.toLocaleString()}
                          </span>
                        </div>
                        
                        {reward.expiryDate && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Expires:</span>
                              <span className="font-medium">{reward.expiryDate}</span>
                            </div>
                            {daysUntilExpiry !== null && daysUntilExpiry > 0 && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span className="text-muted-foreground">Days left:</span>
                                  <span className={daysUntilExpiry <= 7 ? 'text-red-600 font-medium' : ''}>
                                    {daysUntilExpiry} days
                                  </span>
                                </div>
                                <Progress 
                                  value={Math.max(0, 100 - (daysUntilExpiry / 30) * 100)} 
                                  className="h-1" 
                                />
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            className="flex-1" 
                            disabled={reward.status !== 'active'}
                          >
                            Redeem
                          </Button>
                          <Button variant="outline" size="icon">
                            <Gift className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="offers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOffers.map((offer) => (
                <Card key={offer.id} className={`relative ${!offer.isActive ? 'opacity-60' : ''}`}>
                  {!offer.isActive && (
                    <div className="absolute inset-0 bg-black/10 rounded-lg flex items-center justify-center">
                      <Badge variant="secondary">Inactive</Badge>
                    </div>
                  )}
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{offer.title}</CardTitle>
                        <CardDescription>{offer.card}</CardDescription>
                      </div>
                      <Badge className={offer.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                        {offer.discount}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">{offer.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Category:</span>
                          <span className="font-medium">{offer.category}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Valid Until:</span>
                          <span className="font-medium">{offer.validUntil}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          className="flex-1" 
                          disabled={!offer.isActive}
                        >
                          Activate Offer
                        </Button>
                        <Button variant="outline" size="icon">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      </div>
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

export default Rewards;
