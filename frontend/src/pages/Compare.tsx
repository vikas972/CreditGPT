import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Check, X, Star, TrendingUp, CreditCard, Plus } from 'lucide-react';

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

const Compare: React.FC = () => {
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);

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

  const selectedCardData = creditCards.filter(card => selectedCards.includes(card.id));

  const handleCardSelect = (cardId: string) => {
    if (selectedCards.includes(cardId)) {
      setSelectedCards(selectedCards.filter(id => id !== cardId));
    } else if (selectedCards.length < 3) {
      setSelectedCards([...selectedCards, cardId]);
    }
  };

  const getComparisonData = () => {
    const data = [
      { label: 'Annual Fee', key: 'annualFee', format: (value: number) => `₹${value}` },
      { label: 'Interest Rate', key: 'interestRate', format: (value: number) => `${value}%` },
      { label: 'Credit Score Required', key: 'creditScore', format: (value: string) => value },
      { label: 'Cashback Rate', key: 'cashback', format: (value: number) => `${value}%` },
      { label: 'Reward Points', key: 'points', format: (value: number) => value > 0 ? `${value}x` : 'N/A' },
      { label: 'Rating', key: 'rating', format: (value: number) => value.toFixed(1) },
    ];

    return data.map(item => ({
      ...item,
      values: selectedCardData.map(card => {
        const value = item.key === 'cashback' ? card.rewards.cashback :
                     item.key === 'points' ? card.rewards.points :
                     card[item.key as keyof CreditCard];
        return item.format(value as any);
      })
    }));
  };

  const hasDifferences = (values: string[]) => {
    return values.some(value => value !== values[0]);
  };

  const comparisonData = getComparisonData();
  const filteredData = showDifferencesOnly ? comparisonData.filter(item => hasDifferences(item.values)) : comparisonData;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Compare Credit Cards</h1>
              <p className="text-muted-foreground">Side-by-side comparison of up to 3 cards</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant={showDifferencesOnly ? 'gradient' : 'outline'}
                onClick={() => setShowDifferencesOnly(!showDifferencesOnly)}
              >
                Show Differences Only
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Card Selection */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Select Cards to Compare</h2>
            <Badge variant="secondary">{selectedCards.length}/3</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {creditCards.map((card) => (
              <Card 
                key={card.id} 
                className={`cursor-pointer transition-all ${
                  selectedCards.includes(card.id) 
                    ? 'ring-2 ring-primary shadow-lg' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => handleCardSelect(card.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{card.name}</CardTitle>
                      <CardDescription className="text-xs">{card.bank}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{card.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Annual Fee:</span>
                      <span className="font-medium">₹{card.annualFee}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Cashback:</span>
                      <span className="font-medium text-green-600">{card.rewards.cashback}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Credit Score:</span>
                      <span className="font-medium">{card.creditScore}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        {selectedCards.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Comparison Results</h2>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Detailed Comparison</CardTitle>
                <CardDescription>
                  Compare key features and benefits of selected cards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-48">Feature</TableHead>
                      {selectedCardData.map((card) => (
                        <TableHead key={card.id} className="text-center">
                          <div className="space-y-2">
                            <div className="font-medium">{card.name}</div>
                            <div className="text-xs text-muted-foreground">{card.bank}</div>
                            {card.isRecommended && (
                              <Badge className="text-xs bg-gradient-primary text-primary-foreground">
                                Recommended
                              </Badge>
                            )}
                          </div>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.label}</TableCell>
                        {item.values.map((value, valueIndex) => {
                          const isBest = item.label === 'Annual Fee' 
                            ? Math.min(...selectedCardData.map(card => card.annualFee)) === selectedCardData[valueIndex].annualFee
                            : item.label === 'Interest Rate'
                            ? Math.min(...selectedCardData.map(card => card.interestRate)) === selectedCardData[valueIndex].interestRate
                            : item.label === 'Cashback Rate'
                            ? Math.max(...selectedCardData.map(card => card.rewards.cashback)) === selectedCardData[valueIndex].rewards.cashback
                            : item.label === 'Rating'
                            ? Math.max(...selectedCardData.map(card => card.rating)) === selectedCardData[valueIndex].rating
                            : false;
                          
                          return (
                            <TableCell key={valueIndex} className="text-center">
                              <div className={`flex items-center justify-center gap-2 ${
                                isBest ? 'text-green-600 font-semibold' : ''
                              }`}>
                                <span>{value}</span>
                                {isBest && <Check className="w-4 h-4 text-green-600" />}
                              </div>
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Features Comparison */}
        {selectedCards.length > 0 && (
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Features Comparison</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedCardData.map((card) => (
                <Card key={card.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{card.name}</CardTitle>
                    <CardDescription>{card.bank}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Key Features:</h4>
                      <ul className="space-y-2">
                        {card.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4">
                        <Button className="w-full">Apply for {card.name}</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {selectedCards.length === 0 && (
          <section className="text-center py-12">
            <CreditCard className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Select Cards to Compare</h3>
            <p className="text-muted-foreground mb-6">
              Choose up to 3 credit cards from the options above to see a detailed comparison
            </p>
            <Button onClick={() => setSelectedCards(['1', '2'])}>
              <Plus className="w-4 h-4 mr-2" />
              Compare Sample Cards
            </Button>
          </section>
        )}
      </main>
    </div>
  );
};

export default Compare;
