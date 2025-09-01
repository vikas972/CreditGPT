import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, TrendingUp, Clock, Newspaper, CreditCard, Banknote, TrendingDown, AlertTriangle, CheckCircle, Star } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string;
  publishedDate: string;
  readTime: string;
  imageUrl: string;
  isBreaking: boolean;
  isFeatured: boolean;
  tags: string[];
}

const News: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');

  const categories = [
    { id: 'all', label: 'All News', icon: Newspaper },
    { id: 'cards', label: 'Credit Cards', icon: CreditCard },
    { id: 'banks', label: 'Banking', icon: Banknote },
    { id: 'regulations', label: 'Regulations', icon: AlertTriangle },
    { id: 'rewards', label: 'Rewards', icon: Star },
    { id: 'market', label: 'Market Trends', icon: TrendingUp },
  ];

  const sources = ['All Sources', 'RBI', 'Financial Express', 'Economic Times', 'Mint', 'Business Standard', 'Card Issuers'];

  const newsArticles: NewsArticle[] = [
    {
      id: '1',
      title: 'RBI Announces New Credit Card Guidelines for 2024',
      summary: 'The Reserve Bank of India has introduced comprehensive guidelines for credit card issuers, focusing on transparency and consumer protection.',
      content: 'The Reserve Bank of India (RBI) has announced new comprehensive guidelines for credit card issuers that will come into effect from April 2024. These guidelines focus on improving transparency, enhancing consumer protection, and standardizing practices across all banks and financial institutions...',
      category: 'regulations',
      source: 'RBI',
      publishedDate: '2024-01-15',
      readTime: '5 min',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
      isBreaking: true,
      isFeatured: true,
      tags: ['RBI', 'Guidelines', 'Regulations', '2024']
    },
    {
      id: '2',
      title: 'HDFC Bank Launches New Premium Credit Card with Enhanced Benefits',
      summary: 'HDFC Bank introduces the Regalia Elite card with airport lounge access, travel insurance, and premium concierge services.',
      content: 'HDFC Bank has launched its latest premium credit card offering - the Regalia Elite. This new card comes with enhanced benefits including unlimited airport lounge access, comprehensive travel insurance coverage, and 24/7 premium concierge services...',
      category: 'cards',
      source: 'HDFC Bank',
      publishedDate: '2024-01-14',
      readTime: '3 min',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      isBreaking: false,
      isFeatured: true,
      tags: ['HDFC Bank', 'Premium Card', 'Travel Benefits', 'Lounge Access']
    },
    {
      id: '3',
      title: 'Credit Card Spending Hits Record High in December 2024',
      summary: 'Indian consumers spent ₹1.2 lakh crore through credit cards in December, marking a 15% increase from the previous month.',
      content: 'Credit card spending in India reached a new milestone in December 2024, with consumers spending ₹1.2 lakh crore through their credit cards. This represents a 15% increase from November and a 25% year-on-year growth...',
      category: 'market',
      source: 'Economic Times',
      publishedDate: '2024-01-13',
      readTime: '4 min',
      imageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
      isBreaking: false,
      isFeatured: false,
      tags: ['Spending', 'December 2024', 'Market Growth', 'Consumer Behavior']
    },
    {
      id: '4',
      title: 'ICICI Bank Introduces Zero Annual Fee Credit Card for Students',
      summary: 'ICICI Bank launches a student-friendly credit card with no annual fees and educational benefits.',
      content: 'ICICI Bank has introduced a new credit card specifically designed for students. The ICICI Student Credit Card comes with zero annual fees and offers various educational benefits including discounts on books, online courses, and educational supplies...',
      category: 'cards',
      source: 'ICICI Bank',
      publishedDate: '2024-01-12',
      readTime: '3 min',
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      isBreaking: false,
      isFeatured: false,
      tags: ['ICICI Bank', 'Student Card', 'Zero Fees', 'Education Benefits']
    },
    {
      id: '5',
      title: 'New NPCI Guidelines for Credit Card Tokenization',
      summary: 'NPCI releases updated guidelines for credit card tokenization to enhance security and user experience.',
      content: 'The National Payments Corporation of India (NPCI) has released updated guidelines for credit card tokenization. These new guidelines aim to enhance security while improving the user experience for online transactions...',
      category: 'regulations',
      source: 'NPCI',
      publishedDate: '2024-01-11',
      readTime: '6 min',
      imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
      isBreaking: true,
      isFeatured: false,
      tags: ['NPCI', 'Tokenization', 'Security', 'Online Payments']
    },
    {
      id: '6',
      title: 'Axis Bank Partners with E-commerce Giants for Co-branded Cards',
      summary: 'Axis Bank announces partnerships with major e-commerce platforms to launch co-branded credit cards.',
      content: 'Axis Bank has announced strategic partnerships with leading e-commerce platforms to launch co-branded credit cards. These partnerships will offer customers exclusive benefits and rewards when shopping on partner platforms...',
      category: 'cards',
      source: 'Business Standard',
      publishedDate: '2024-01-10',
      readTime: '4 min',
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      isBreaking: false,
      isFeatured: false,
      tags: ['Axis Bank', 'Co-branded Cards', 'E-commerce', 'Partnerships']
    }
  ];

  const filteredArticles = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSource = selectedSource === 'all' || article.source === selectedSource;
    
    return matchesSearch && matchesCategory && matchesSource;
  });

  const breakingNews = newsArticles.filter(article => article.isBreaking);
  const featuredNews = newsArticles.filter(article => article.isFeatured);

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.id === category);
    return categoryData ? categoryData.icon : Newspaper;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'regulations': return 'bg-red-100 text-red-800';
      case 'cards': return 'bg-blue-100 text-blue-800';
      case 'banks': return 'bg-green-100 text-green-800';
      case 'rewards': return 'bg-purple-100 text-purple-800';
      case 'market': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search credit card news..." 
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
        {/* Breaking News */}
        {breakingNews.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h2 className="text-xl font-bold text-red-600">Breaking News</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {breakingNews.map((article) => (
                <Card key={article.id} className="border-l-4 border-l-red-500 hover:shadow-lg transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="destructive">Breaking</Badge>
                      <Badge variant="outline">{article.source}</Badge>
                    </div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription>{article.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span>{article.publishedDate}</span>
                      <span>{article.readTime} read</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {article.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Featured News */}
        {featuredNews.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-yellow-600" />
              <h2 className="text-xl font-bold">Featured News</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredNews.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{article.source}</Badge>
                      <Badge className={getCategoryColor(article.category)}>
                        {categories.find(cat => cat.id === article.category)?.label}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription>{article.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span>{article.publishedDate}</span>
                      <span>{article.readTime} read</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-4 items-center">
            <Select value={selectedSource} onValueChange={setSelectedSource}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Source" />
              </SelectTrigger>
              <SelectContent>
                {sources.map((source) => (
                  <SelectItem key={source} value={source === 'All Sources' ? 'all' : source}>
                    {source}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* All News */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Newspaper className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Latest News</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{article.source}</Badge>
                    <Badge className={getCategoryColor(article.category)}>
                      {categories.find(cat => cat.id === article.category)?.label}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>{article.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>{article.publishedDate}</span>
                    <span>{article.readTime} read</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {article.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full mt-4">Read Full Article</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default News;
