import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Star, TrendingUp, CreditCard, ShoppingBag, Plane, Car, Coffee } from 'lucide-react';

interface CreditCard {
  id: string;
  name: string;
  bank: string;
  type: string;
  annualFee: number;
  interestRate: number;
  creditScore: string;
  rewards: {
    cashback: number;
    points: number;
    categories: string[];
  };
  features: string[];
  image: string;
  rating: number;
  isRecommended: boolean;
}

const Cards: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBank, setSelectedBank] = useState('all');

  const categories = [
    { id: 'all', label: 'All Cards', icon: CreditCard },
    { id: 'cashback', label: 'Cashback', icon: ShoppingBag },
    { id: 'travel', label: 'Travel', icon: Plane },
    { id: 'fuel', label: 'Fuel', icon: Car },
    { id: 'dining', label: 'Dining', icon: Coffee },
  ];

  const banks = ['All Banks', 'HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Mahindra', 'Citibank'];

  const creditCards: CreditCard[] = [
    {
      id: '1',
      name: 'HDFC Regalia',
      bank: 'HDFC Bank',
      type: 'Premium',
      annualFee: 2500,
      interestRate: 3.49,
      creditScore: '750+',
      rewards: {
        cashback: 2.5,
        points: 12,
        categories: ['Travel', 'Dining', 'Shopping']
      },
      features: ['Airport Lounge Access', 'Travel Insurance', 'Concierge Services'],
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80',
      rating: 4.8,
      isRecommended: true
    },
    {
      id: '2',
      name: 'ICICI Amazon Pay',
      bank: 'ICICI Bank',
      type: 'Cashback',
      annualFee: 0,
      interestRate: 3.99,
      creditScore: '700+',
      rewards: {
        cashback: 5,
        points: 0,
        categories: ['Amazon', 'Online Shopping', 'Bill Payments']
      },
      features: ['No Annual Fee', 'Amazon Prime Benefits', 'Contactless Payments'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80',
      rating: 4.6,
      isRecommended: false
    },
    {
      id: '3',
      name: 'SBI SimplyCLICK',
      bank: 'SBI',
      type: 'Online Shopping',
      annualFee: 999,
      interestRate: 3.99,
      creditScore: '650+',
      rewards: {
        cashback: 10,
        points: 0,
        categories: ['Online Shopping', 'Dining', 'Movies']
      },
      features: ['Online Shopping Rewards', 'Movie Ticket Discounts', 'Fuel Surcharge Waiver'],
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&q=80',
      rating: 4.4,
      isRecommended: false
    },
    {
      id: '4',
      name: 'Axis Flipkart',
      bank: 'Axis Bank',
      type: 'E-commerce',
      annualFee: 500,
      interestRate: 3.99,
      creditScore: '700+',
      rewards: {
        cashback: 5,
        points: 0,
        categories: ['Flipkart', 'Online Shopping', 'Entertainment']
      },
      features: ['Flipkart Vouchers', 'No Cost EMI', 'Welcome Benefits'],
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80',
      rating: 4.5,
      isRecommended: false
    }
  ];

  const filteredCards = creditCards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         card.bank.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || card.rewards.categories.some(cat => 
      cat.toLowerCase().includes(selectedCategory)
    );
    const matchesBank = selectedBank === 'all' || card.bank === selectedBank;
    
    return matchesSearch && matchesCategory && matchesBank;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search credit cards..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
                key={category.id}
                variant={selectedCategory === category.id ? 'gradient' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.label}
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
              <h1 className="text-2xl font-bold mb-2">Find Your Perfect Credit Card</h1>
              <p className="opacity-90">Compare and choose from India's best credit cards</p>
            </div>
            <CreditCard className="w-12 h-12 opacity-50" />
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-4 items-center">
            <Select value={selectedBank} onValueChange={setSelectedBank}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Bank" />
              </SelectTrigger>
              <SelectContent>
                {banks.map((bank) => (
                  <SelectItem key={bank} value={bank === 'All Banks' ? 'all' : bank}>
                    {bank}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* Recommended Cards */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Recommended for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.filter(card => card.isRecommended).map((card) => (
              <Card key={card.id} className="relative overflow-hidden hover:shadow-lg transition-all">
                {card.isRecommended && (
                  <Badge className="absolute top-4 right-4 bg-gradient-primary text-primary-foreground">
                    Recommended
                  </Badge>
                )}
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{card.name}</CardTitle>
                      <CardDescription>{card.bank}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{card.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Annual Fee:</span>
                      <span className="font-medium">₹{card.annualFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interest Rate:</span>
                      <span className="font-medium">{card.interestRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Credit Score:</span>
                      <span className="font-medium">{card.creditScore}</span>
                    </div>
                    <div className="pt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Cashback:</span>
                        <span className="font-medium text-green-600">{card.rewards.cashback}%</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {card.rewards.categories.map((category) => (
                          <Badge key={category} variant="secondary" className="text-xs">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full mt-4">Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* All Cards */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">All Credit Cards</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.map((card) => (
              <Card key={card.id} className="relative overflow-hidden hover:shadow-lg transition-all">
                {card.isRecommended && (
                  <Badge className="absolute top-4 right-4 bg-gradient-primary text-primary-foreground">
                    Recommended
                  </Badge>
                )}
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{card.name}</CardTitle>
                      <CardDescription>{card.bank}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{card.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Annual Fee:</span>
                      <span className="font-medium">₹{card.annualFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interest Rate:</span>
                      <span className="font-medium">{card.interestRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Credit Score:</span>
                      <span className="font-medium">{card.creditScore}</span>
                    </div>
                    <div className="pt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Cashback:</span>
                        <span className="font-medium text-green-600">{card.rewards.cashback}%</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {card.rewards.categories.map((category) => (
                          <Badge key={category} variant="secondary" className="text-xs">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full mt-4">Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Cards;
