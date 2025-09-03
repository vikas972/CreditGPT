import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, CreditCard, Shield, Bell, Settings, Edit, Camera, Download, Share2, Trash2, Plus, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { apiService, CreditCard as ApiCreditCard } from '../services/api';

interface CreditCard {
  id: string;
  name: string;
  cardNumber: string;
  bank: string;
  type: string;
  expiryDate: string;
  creditLimit: number;
  currentBalance: number;
  status: 'active' | 'inactive' | 'expired';
}

const Profile: React.FC = () => {
  const { selectedUser } = useUser();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [creditCards, setCreditCards] = useState<ApiCreditCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreditCards = async () => {
      if (!selectedUser) return;
      
      try {
        setLoading(true);
        const cards = await apiService.getCreditCards(selectedUser.id);
        setCreditCards(cards);
      } catch (err) {
        console.error('Error fetching credit cards:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCreditCards();
  }, [selectedUser]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 650) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCreditScoreLabel = (score: number) => {
    if (score >= 750) return 'Excellent';
    if (score >= 650) return 'Good';
    if (score >= 550) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Profile</h1>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                <Edit className="w-4 h-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Profile Overview */}
        <section className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" />
                    <AvatarFallback className="text-2xl">RS</AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                      <Camera className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{selectedUser?.name || 'Loading...'}</h2>
                      <p className="text-muted-foreground mb-1">{selectedUser?.occupation || 'Loading...'}</p>
                      <p className="text-muted-foreground">Member since {selectedUser?.member_since ? new Date(selectedUser.member_since).toLocaleDateString() : 'Loading...'}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold mb-1">
                        <span className={getCreditScoreColor(selectedUser?.credit_score || 0)}>
                          {selectedUser?.credit_score || 'Loading...'}
                        </span>
                      </div>
                      <Badge className={getCreditScoreColor(selectedUser?.credit_score || 0).replace('text-', 'bg-').replace('-600', '-100') + ' ' + getCreditScoreColor(selectedUser?.credit_score || 0)}>
                        {getCreditScoreLabel(selectedUser?.credit_score || 0)} Credit Score
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{creditCards.length}</div>
                      <div className="text-sm text-muted-foreground">Active Cards</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">₹{creditCards.reduce((sum, card) => sum + card.creditLimit, 0).toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Total Credit Limit</div>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">₹{selectedUser?.annual_income?.toLocaleString() || 'Loading...'}</div>
                      <div className="text-sm text-muted-foreground">Annual Income</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="cards">Credit Cards</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <p className="text-sm">{selectedUser?.email || 'Loading...'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Phone</label>
                      <p className="text-sm">{selectedUser?.phone || 'Loading...'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                      <p className="text-sm">{selectedUser?.date_of_birth ? new Date(selectedUser.date_of_birth).toLocaleDateString() : 'Loading...'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">PAN Number</label>
                      <p className="text-sm">{selectedUser?.pan_number || 'Loading...'}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Address</label>
                    <p className="text-sm">{selectedUser?.address || 'Loading...'}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Credit Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Credit Limit</span>
                      <span className="font-medium">₹{creditCards.reduce((sum, card) => sum + card.creditLimit, 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Balance</span>
                      <span className="font-medium">₹{creditCards.reduce((sum, card) => sum + card.currentBalance, 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Available Credit</span>
                      <span className="font-medium text-green-600">₹{(creditCards.reduce((sum, card) => sum + card.creditLimit, 0) - creditCards.reduce((sum, card) => sum + card.currentBalance, 0)).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Credit Utilization</span>
                      <span className="font-medium">{(creditCards.reduce((sum, card) => sum + card.currentBalance, 0) / creditCards.reduce((sum, card) => sum + card.creditLimit, 0) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Credit Cards Tab */}
          <TabsContent value="cards" className="mt-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Your Credit Cards</h3>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Card
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loading ? (
                  <div className="col-span-full flex items-center justify-center py-8">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-muted-foreground">Loading credit cards...</p>
                    </div>
                  </div>
                ) : creditCards.length === 0 ? (
                  <div className="col-span-full flex items-center justify-center py-8">
                    <div className="text-center">
                      <p className="text-muted-foreground">No credit cards found for {selectedUser?.name}</p>
                    </div>
                  </div>
                ) : (
                  creditCards.map((card) => (
                    <Card key={card.id} className="hover:shadow-lg transition-all">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-green-100 text-green-800">
                            Active
                          </Badge>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <Edit className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <CardTitle className="text-lg">{card.name}</CardTitle>
                        <CardDescription>{card.bank_name}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Type</span>
                            <span>{card.type}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Annual Fee</span>
                            <span>₹{card.annual_fee}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Interest Rate</span>
                            <span>{card.interest_rate}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Credit Limit</span>
                            <span>₹{card.credit_limit.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Current Balance</span>
                            <span>₹{card.current_balance.toLocaleString()}</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Download className="w-3 h-3 mr-1" />
                            Statement
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Share2 className="w-3 h-3 mr-1" />
                            Share
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">SMS Verification</p>
                      <p className="text-sm text-muted-foreground">Receive OTP via SMS for transactions</p>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">App-based 2FA</p>
                      <p className="text-sm text-muted-foreground">Use authenticator app for verification</p>
                    </div>
                    <Button variant="outline">Setup</Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Transaction Alerts</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SMS Alerts for all transactions</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email notifications</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Push notifications</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Credit Card Alerts</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Payment due reminders</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Credit limit alerts</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Reward point updates</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">New offers and deals</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Privacy Settings</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Share spending insights</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Personalized recommendations</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;