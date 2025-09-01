import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, CreditCard, AlertTriangle, CheckCircle, Info, Clock, Trash2, Settings, Filter, Search, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high';
  actionRequired?: boolean;
}

const Notifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'alert',
      title: 'Credit Card Payment Due Soon',
      message: 'Your HDFC Regalia credit card payment of ₹15,000 is due in 3 days. Avoid late fees by paying on time.',
      timestamp: '2 hours ago',
      isRead: false,
      category: 'Payment',
      priority: 'high',
      actionRequired: true
    },
    {
      id: '2',
      type: 'success',
      title: 'Reward Points Credited',
      message: '2,500 reward points have been credited to your ICICI Amazon Pay card for your recent Amazon purchase.',
      timestamp: '1 day ago',
      isRead: true,
      category: 'Rewards',
      priority: 'low'
    },
    {
      id: '3',
      type: 'warning',
      title: 'Credit Limit Utilization High',
      message: 'Your credit card utilization is at 85%. Consider paying off some balance to improve your credit score.',
      timestamp: '2 days ago',
      isRead: false,
      category: 'Credit Score',
      priority: 'medium'
    },
    {
      id: '4',
      type: 'info',
      title: 'New Credit Card Offer',
      message: 'HDFC Bank is offering 0% interest on balance transfers for 6 months. Check if you qualify.',
      timestamp: '3 days ago',
      isRead: true,
      category: 'Offers',
      priority: 'low'
    },
    {
      id: '5',
      type: 'alert',
      title: 'Suspicious Transaction Detected',
      message: 'Unusual transaction of ₹2,500 detected on your Axis Bank card. Please verify if this was you.',
      timestamp: '4 days ago',
      isRead: false,
      category: 'Security',
      priority: 'high',
      actionRequired: true
    },
    {
      id: '6',
      type: 'success',
      title: 'Credit Score Improved',
      message: 'Congratulations! Your credit score has improved by 25 points this month.',
      timestamp: '1 week ago',
      isRead: true,
      category: 'Credit Score',
      priority: 'low'
    },
    {
      id: '7',
      type: 'info',
      title: 'Annual Fee Waiver Available',
      message: 'You can waive your annual fee by spending ₹50,000 in the next 30 days.',
      timestamp: '1 week ago',
      isRead: true,
      category: 'Fees',
      priority: 'medium'
    },
    {
      id: '8',
      type: 'warning',
      title: 'Card Expiring Soon',
      message: 'Your SBI SimplyCLICK card expires in 2 months. Request a replacement card now.',
      timestamp: '2 weeks ago',
      isRead: false,
      category: 'Card Management',
      priority: 'medium'
    }
  ]);

  const categories = ['All', 'Payment', 'Rewards', 'Credit Score', 'Security', 'Offers', 'Fees', 'Card Management'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'alert': return AlertTriangle;
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'info': return Info;
      default: return Bell;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'alert': return 'bg-red-100 text-red-800 border-red-200';
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Payment': return CreditCard;
      case 'Rewards': return '🎁';
      case 'Credit Score': return '📊';
      case 'Security': return '🔒';
      case 'Offers': return '💎';
      case 'Fees': return '💰';
      case 'Card Management': return CreditCard;
      default: return Bell;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notification.isRead;
    if (activeTab === 'alerts') return notification.type === 'alert';
    if (activeTab === 'payments') return notification.category === 'Payment';
    if (activeTab === 'rewards') return notification.category === 'Rewards';
    return notification.category === activeTab;
  });

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const alertCount = notifications.filter(n => n.type === 'alert').length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bell className="w-6 h-6 text-primary" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl font-bold">Notifications</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                Mark All Read
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium">Total: {notifications.length}</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm font-medium">Unread: {unreadCount}</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-yellow-50 rounded-lg">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium">Alerts: {alertCount}</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium">Read: {notifications.length - unreadCount}</span>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="rewards">Rewards</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-muted-foreground">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`transition-all hover:shadow-md ${
                  !notification.isRead ? 'border-l-4 border-l-primary bg-primary/5' : ''
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                                         <div className={`p-2 rounded-full ${getTypeColor(notification.type)}`}>
                       {typeof getCategoryIcon(notification.category) === 'string' ? 
                         <span className="text-lg">{getCategoryIcon(notification.category) as string}</span> : 
                         React.createElement(getCategoryIcon(notification.category) as React.ComponentType<any>)
                       }
                     </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {notification.title}
                          </h3>
                          {notification.actionRequired && (
                            <Badge variant="destructive" className="text-xs">Action Required</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`} />
                          <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                        </div>
                      </div>
                      
                      <p className={`text-sm mb-3 ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {notification.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs capitalize">
                            {notification.priority} Priority
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {!notification.isRead && (
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => markAsRead(notification.id)}
                              className="h-8 px-2 text-xs"
                            >
                              Mark Read
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => deleteNotification(notification.id)}
                            className="h-8 w-8"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Notifications;