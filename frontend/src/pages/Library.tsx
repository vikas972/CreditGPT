import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Search, Filter, CreditCard, FileText, Bookmark, Star, Clock, TrendingUp, Download, Share2, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SavedContent {
  id: string;
  type: 'card' | 'article' | 'guide' | 'comparison';
  title: string;
  description: string;
  category: string;
  savedDate: string;
  tags: string[];
  isFavorite: boolean;
}

const Library: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['All Categories', 'Credit Cards', 'Rewards', 'Travel', 'Shopping', 'Fuel', 'Dining', 'Student Cards'];

  const savedContent: SavedContent[] = [
    {
      id: '1',
      type: 'card',
      title: 'HDFC Regalia Credit Card',
      description: 'Premium credit card with airport lounge access and travel benefits',
      category: 'Travel',
      savedDate: '2024-01-15',
      tags: ['Premium', 'Travel', 'Lounge Access'],
      isFavorite: true
    },
    {
      id: '2',
      type: 'article',
      title: 'How to Maximize Credit Card Rewards',
      description: 'Complete guide to earning maximum points and cashback from your credit cards',
      category: 'Rewards',
      savedDate: '2024-01-14',
      tags: ['Rewards', 'Tips', 'Guide'],
      isFavorite: true
    },
    {
      id: '3',
      type: 'comparison',
      title: 'HDFC vs ICICI Credit Cards Comparison',
      description: 'Detailed comparison of credit cards from HDFC and ICICI banks',
      category: 'Credit Cards',
      savedDate: '2024-01-13',
      tags: ['Comparison', 'HDFC', 'ICICI'],
      isFavorite: false
    },
    {
      id: '4',
      type: 'guide',
      title: 'Credit Score Improvement Guide',
      description: 'Step-by-step guide to improve your credit score for better card approvals',
      category: 'Credit Cards',
      savedDate: '2024-01-12',
      tags: ['Credit Score', 'Improvement', 'Guide'],
      isFavorite: true
    },
    {
      id: '5',
      type: 'card',
      title: 'ICICI Amazon Pay Credit Card',
      description: 'Cashback credit card with Amazon benefits and no annual fee',
      category: 'Shopping',
      savedDate: '2024-01-11',
      tags: ['Cashback', 'Amazon', 'No Annual Fee'],
      isFavorite: false
    },
    {
      id: '6',
      type: 'article',
      title: 'Best Credit Cards for Students',
      description: 'Top credit card options for students with no credit history',
      category: 'Student Cards',
      savedDate: '2024-01-10',
      tags: ['Student', 'No Credit History', 'First Card'],
      isFavorite: false
    }
  ];

  const filteredContent = savedContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || content.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || content.category === selectedCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'card': return CreditCard;
      case 'article': return FileText;
      case 'guide': return BookOpen;
      case 'comparison': return TrendingUp;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'card': return 'bg-blue-100 text-blue-800';
      case 'article': return 'bg-green-100 text-green-800';
      case 'guide': return 'bg-purple-100 text-purple-800';
      case 'comparison': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'card': return 'Credit Card';
      case 'article': return 'Article';
      case 'guide': return 'Guide';
      case 'comparison': return 'Comparison';
      default: return 'Content';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">My Library</h1>
            <Button>
              <Bookmark className="w-4 h-4 mr-2" />
              Add New
            </Button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search saved content..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 h-10 bg-muted/50"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-blue-100">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{savedContent.filter(c => c.type === 'card').length}</p>
                    <p className="text-xs text-muted-foreground">Saved Cards</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-green-100">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{savedContent.filter(c => c.type === 'article').length}</p>
                    <p className="text-xs text-muted-foreground">Articles</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-purple-100">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{savedContent.filter(c => c.type === 'guide').length}</p>
                    <p className="text-xs text-muted-foreground">Guides</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-orange-100">
                    <Star className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{savedContent.filter(c => c.isFavorite).length}</p>
                    <p className="text-xs text-muted-foreground">Favorites</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-4 items-center">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="card">Credit Cards</SelectItem>
                <SelectItem value="article">Articles</SelectItem>
                <SelectItem value="guide">Guides</SelectItem>
                <SelectItem value="comparison">Comparisons</SelectItem>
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

        {/* Content Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content) => {
              const IconComponent = getTypeIcon(content.type);
              return (
                <Card key={content.id} className="hover:shadow-lg transition-all">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getTypeColor(content.type)}>
                        {getTypeLabel(content.type)}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => console.log('Toggle favorite')}
                        >
                          <Star className={`w-3 h-3 ${content.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                        </Button>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{content.title}</CardTitle>
                    <CardDescription>{content.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Category: {content.category}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {content.savedDate}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {content.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Share2 className="w-3 h-3 mr-1" />
                          Share
                        </Button>
                        <Button variant="outline" size="icon" className="h-8 w-8">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Library;