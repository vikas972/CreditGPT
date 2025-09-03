import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Star, TrendingUp, CreditCard, ShoppingBag, Plane, Car, Coffee } from 'lucide-react';
import { apiService, CreditCard as ApiCreditCard } from '../services/api';
import { useUser } from '../contexts/UserContext';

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
  const { selectedUser } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBank, setSelectedBank] = useState('all');
  const [creditCards, setCreditCards] = useState<ApiCreditCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Cards', icon: CreditCard },
    { id: 'cashback', label: 'Cashback', icon: ShoppingBag },
    { id: 'travel', label: 'Travel', icon: Plane },
    { id: 'fuel', label: 'Fuel', icon: Car },
    { id: 'dining', label: 'Dining', icon: Coffee },
  ];

  const banks = ['All Banks', 'HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Mahindra', 'Citibank'];

  useEffect(() => {
    const fetchCreditCards = async () => {
      if (!selectedUser) return;
      
      try {
        setLoading(true);
        setError(null);
        const cards = await apiService.getCreditCards(selectedUser.id);
        setCreditCards(cards);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch credit cards');
        console.error('Error fetching credit cards:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCreditCards();
  }, [selectedUser]);

  const filteredCards = creditCards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         card.bank_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || card.type.toLowerCase().includes(selectedCategory);
    const matchesBank = selectedBank === 'all' || card.bank_name === selectedBank;
    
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
            {loading ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading credit cards...</p>
                </div>
              </div>
            ) : error ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="text-center">
                  <p className="text-red-500 mb-4">{error}</p>
                  <Button onClick={() => window.location.reload()}>Retry</Button>
                </div>
              </div>
            ) : filteredCards.length === 0 ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="text-center">
                  <p className="text-muted-foreground">No credit cards found for {selectedUser?.name}</p>
                </div>
              </div>
            ) : (
              filteredCards.map((card) => (
                <Card key={card.id} className="relative overflow-hidden hover:shadow-lg transition-all">
                  {card.is_recommended && (
                    <Badge className="absolute top-4 right-4 bg-gradient-primary text-primary-foreground">
                      Recommended
                    </Badge>
                  )}
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{card.name}</CardTitle>
                        <CardDescription>{card.bank_name}</CardDescription>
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
                        <span className="font-medium">₹{card.annual_fee}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Interest Rate:</span>
                        <span className="font-medium">{card.interest_rate}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Credit Limit:</span>
                        <span className="font-medium">₹{card.credit_limit.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Current Balance:</span>
                        <span className="font-medium">₹{card.current_balance.toLocaleString()}</span>
                      </div>
                      <div className="pt-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Type:</span>
                          <span className="font-medium text-green-600">{card.type}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="secondary" className="text-xs">
                            {card.type}
                          </Badge>
                        </div>
                      </div>
                      <Button className="w-full mt-4">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Cards;
