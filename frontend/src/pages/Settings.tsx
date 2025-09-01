import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Settings as SettingsIcon, CreditCard, Bell, Shield, User, Globe, Download, Trash2, Eye, EyeOff, Lock, Smartphone, Mail, ShieldCheck } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [notifications, setNotifications] = useState({
    paymentReminders: true,
    creditLimitAlerts: true,
    rewardUpdates: true,
    newOffers: false,
    securityAlerts: true,
    statementReminders: true,
    balanceTransferOffers: false,
    annualFeeReminders: true
  });

  const [privacy, setPrivacy] = useState({
    shareSpendingInsights: false,
    personalizedRecommendations: true,
    thirdPartyAnalytics: false,
    marketingCommunications: false,
    locationServices: false,
    socialFeatures: false
  });

  const [security, setSecurity] = useState({
    biometricLogin: true,
    twoFactorAuth: true,
    transactionPIN: true,
    cardLock: false,
    internationalTransactions: true,
    onlineTransactions: true,
    contactlessPayments: true
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const handleSecurityChange = (key: string, value: boolean) => {
    setSecurity(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Settings</h1>
            <div className="flex gap-2">
              <Button variant="outline">Reset to Default</Button>
              <Button>Save Changes</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>

          {/* General Settings Tab */}
          <TabsContent value="general" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Account Information
                  </CardTitle>
                  <CardDescription>Manage your basic account details and preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Currency</label>
                    <Select defaultValue="inr">
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inr">Indian Rupee (₹)</SelectItem>
                        <SelectItem value="usd">US Dollar ($)</SelectItem>
                        <SelectItem value="eur">Euro (€)</SelectItem>
                        <SelectItem value="gbp">British Pound (£)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Language</label>
                    <Select defaultValue="english">
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="gujarati">Gujarati</SelectItem>
                        <SelectItem value="tamil">Tamil</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Time Zone</label>
                    <Select defaultValue="ist">
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ist">India Standard Time (IST)</SelectItem>
                        <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
                        <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
                        <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date Format</label>
                    <Select defaultValue="dd-mm-yyyy">
                      <SelectTrigger>
                        <SelectValue placeholder="Select date format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd-mm-yyyy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="mm-dd-yyyy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY/MM/DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Credit Card Preferences
                  </CardTitle>
                  <CardDescription>Customize your credit card experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Payment Method</label>
                    <Select defaultValue="auto">
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Auto-pay (Full Amount)</SelectItem>
                        <SelectItem value="minimum">Minimum Payment</SelectItem>
                        <SelectItem value="custom">Custom Amount</SelectItem>
                        <SelectItem value="manual">Manual Payment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Statement Cycle</label>
                    <Select defaultValue="monthly">
                      <SelectTrigger>
                        <SelectValue placeholder="Select statement cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reward Redemption</label>
                    <Select defaultValue="automatic">
                      <SelectTrigger>
                        <SelectValue placeholder="Select redemption preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="automatic">Automatic (Statement Credit)</SelectItem>
                        <SelectItem value="manual">Manual Redemption</SelectItem>
                        <SelectItem value="giftcards">Gift Cards</SelectItem>
                        <SelectItem value="travel">Travel Rewards</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Spending Categories</label>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Groceries</Badge>
                      <Badge variant="secondary">Fuel</Badge>
                      <Badge variant="secondary">Dining</Badge>
                      <Badge variant="secondary">Travel</Badge>
                      <Badge variant="secondary">Shopping</Badge>
                      <Badge variant="outline">+ Add More</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Manage how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Payment & Billing</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Payment Due Reminders</p>
                        <p className="text-sm text-muted-foreground">Get notified before your credit card payment is due</p>
                      </div>
                      <Switch 
                        checked={notifications.paymentReminders} 
                        onCheckedChange={(checked) => handleNotificationChange('paymentReminders', checked)} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Credit Limit Alerts</p>
                        <p className="text-sm text-muted-foreground">Receive alerts when approaching your credit limit</p>
                      </div>
                      <Switch 
                        checked={notifications.creditLimitAlerts} 
                        onCheckedChange={(checked) => handleNotificationChange('creditLimitAlerts', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Statement Reminders</p>
                        <p className="text-sm text-muted-foreground">Get notified when your monthly statement is ready</p>
                      </div>
                      <Switch 
                        checked={notifications.statementReminders} 
                        onCheckedChange={(checked) => handleNotificationChange('statementReminders', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Annual Fee Reminders</p>
                        <p className="text-sm text-muted-foreground">Get notified about upcoming annual fees</p>
                      </div>
                      <Switch 
                        checked={notifications.annualFeeReminders} 
                        onCheckedChange={(checked) => handleNotificationChange('annualFeeReminders', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Rewards & Offers</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Reward Point Updates</p>
                        <p className="text-sm text-muted-foreground">Get notified about new reward points earned</p>
                      </div>
                      <Switch 
                        checked={notifications.rewardUpdates} 
                        onCheckedChange={(checked) => handleNotificationChange('rewardUpdates', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">New Offers & Deals</p>
                        <p className="text-sm text-muted-foreground">Receive notifications about new credit card offers</p>
                      </div>
                      <Switch 
                        checked={notifications.newOffers} 
                        onCheckedChange={(checked) => handleNotificationChange('newOffers', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Balance Transfer Offers</p>
                        <p className="text-sm text-muted-foreground">Get notified about balance transfer promotions</p>
                      </div>
                      <Switch 
                        checked={notifications.balanceTransferOffers} 
                        onCheckedChange={(checked) => handleNotificationChange('balanceTransferOffers', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Security & Safety</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Security Alerts</p>
                        <p className="text-sm text-muted-foreground">Get notified about suspicious activities</p>
                      </div>
                      <Switch 
                        checked={notifications.securityAlerts} 
                        onCheckedChange={(checked) => handleNotificationChange('securityAlerts', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Notification Channels</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">Email</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      <span className="text-sm">Push</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4" />
                      <span className="text-sm">SMS</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage your account security and authentication methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Authentication</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Biometric Login</p>
                        <p className="text-sm text-muted-foreground">Use fingerprint or face recognition to log in</p>
                      </div>
                      <Switch 
                        checked={security.biometricLogin} 
                        onCheckedChange={(checked) => handleSecurityChange('biometricLogin', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                      </div>
                      <Switch 
                        checked={security.twoFactorAuth} 
                        onCheckedChange={(checked) => handleSecurityChange('twoFactorAuth', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Transaction PIN</p>
                        <p className="text-sm text-muted-foreground">Require PIN for all transactions</p>
                      </div>
                      <Switch 
                        checked={security.transactionPIN} 
                        onCheckedChange={(checked) => handleSecurityChange('transactionPIN', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Card Controls</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Card Lock</p>
                        <p className="text-sm text-muted-foreground">Temporarily lock your card if misplaced</p>
                      </div>
                      <Switch 
                        checked={security.cardLock} 
                        onCheckedChange={(checked) => handleSecurityChange('cardLock', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">International Transactions</p>
                        <p className="text-sm text-muted-foreground">Allow transactions outside India</p>
                      </div>
                      <Switch 
                        checked={security.internationalTransactions} 
                        onCheckedChange={(checked) => handleSecurityChange('internationalTransactions', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Online Transactions</p>
                        <p className="text-sm text-muted-foreground">Allow online and e-commerce transactions</p>
                      </div>
                      <Switch 
                        checked={security.onlineTransactions} 
                        onCheckedChange={(checked) => handleSecurityChange('onlineTransactions', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Contactless Payments</p>
                        <p className="text-sm text-muted-foreground">Allow tap-and-pay transactions</p>
                      </div>
                      <Switch 
                        checked={security.contactlessPayments} 
                        onCheckedChange={(checked) => handleSecurityChange('contactlessPayments', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Session Management</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Auto-logout</p>
                        <p className="text-sm text-muted-foreground">Automatically log out after 15 minutes of inactivity</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Remember Device</p>
                        <p className="text-sm text-muted-foreground">Remember this device for 30 days</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  Privacy Settings
                </CardTitle>
                <CardDescription>Control how your data is used and shared</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Data Usage</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Share Spending Insights</p>
                        <p className="text-sm text-muted-foreground">Allow us to analyze your spending patterns for better recommendations</p>
                      </div>
                      <Switch 
                        checked={privacy.shareSpendingInsights} 
                        onCheckedChange={(checked) => handlePrivacyChange('shareSpendingInsights', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Personalized Recommendations</p>
                        <p className="text-sm text-muted-foreground">Receive personalized credit card and offer recommendations</p>
                      </div>
                      <Switch 
                        checked={privacy.personalizedRecommendations} 
                        onCheckedChange={(checked) => handlePrivacyChange('personalizedRecommendations', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Third-party Analytics</p>
                        <p className="text-sm text-muted-foreground">Allow third-party services to analyze app usage</p>
                      </div>
                      <Switch 
                        checked={privacy.thirdPartyAnalytics} 
                        onCheckedChange={(checked) => handlePrivacyChange('thirdPartyAnalytics', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Communications</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Marketing Communications</p>
                        <p className="text-sm text-muted-foreground">Receive promotional emails and offers</p>
                      </div>
                      <Switch 
                        checked={privacy.marketingCommunications} 
                        onCheckedChange={(checked) => handlePrivacyChange('marketingCommunications', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Location Services</p>
                        <p className="text-sm text-muted-foreground">Use location for nearby offers and ATM locations</p>
                      </div>
                      <Switch 
                        checked={privacy.locationServices} 
                        onCheckedChange={(checked) => handlePrivacyChange('locationServices', checked)} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Social Features</p>
                        <p className="text-sm text-muted-foreground">Share achievements and connect with friends</p>
                      </div>
                      <Switch 
                        checked={privacy.socialFeatures} 
                        onCheckedChange={(checked) => handlePrivacyChange('socialFeatures', checked)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Data Management</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Download My Data</p>
                        <p className="text-sm text-muted-foreground">Get a copy of all your data</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Delete Account</p>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                      </div>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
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

export default Settings;