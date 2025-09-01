import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, Bot, User, Sparkles, CreditCard, TrendingUp, Gift, AlertTriangle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'card_recommendation';
  suggestions?: string[];
  cardRecommendation?: {
    name: string;
    bank: string;
    reason: string;
    benefits: string[];
  };
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI credit card assistant. I can help you find the best credit cards, compare offers, track your spending, and answer any questions about credit cards. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
      suggestions: [
        "Which card is best for online shopping?",
        "Compare HDFC Regalia vs ICICI Amazon Pay",
        "How to improve my credit score?",
        "Show me travel credit cards"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: CreditCard, label: 'Find Best Card', query: 'Recommend the best credit card for me' },
    { icon: TrendingUp, label: 'Compare Cards', query: 'Compare HDFC Regalia and ICICI Amazon Pay' },
    { icon: Gift, label: 'Rewards Guide', query: 'How do credit card rewards work?' },
    { icon: AlertTriangle, label: 'Credit Score', query: 'How can I improve my credit score?' },
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const generateBotResponse = (userInput: string): Message => {
    const input = userInput.toLowerCase();
    
    if (input.includes('online shopping') || input.includes('amazon') || input.includes('e-commerce')) {
      return {
        id: Date.now().toString(),
        text: "For online shopping, I recommend the ICICI Amazon Pay Credit Card. Here's why it's perfect for you:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'card_recommendation',
        cardRecommendation: {
          name: 'ICICI Amazon Pay Credit Card',
          bank: 'ICICI Bank',
          reason: 'Best for online shopping and Amazon purchases',
          benefits: [
            '5% cashback on Amazon purchases',
            '2% cashback on bill payments',
            'No annual fee',
            'Amazon Prime membership benefits'
          ]
        },
        suggestions: [
          "Apply for this card",
          "Compare with other shopping cards",
          "Show me more cashback cards"
        ]
      };
    }

    if (input.includes('compare') || input.includes('vs') || input.includes('versus')) {
      return {
        id: Date.now().toString(),
        text: "I'll help you compare those cards. Here's a detailed comparison:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        suggestions: [
          "Show comparison table",
          "Which one is better for me?",
          "Apply for the better card"
        ]
      };
    }

    if (input.includes('credit score') || input.includes('improve')) {
      return {
        id: Date.now().toString(),
        text: "Here are some tips to improve your credit score:\n\n• Pay bills on time\n• Keep credit utilization below 30%\n• Don't close old credit accounts\n• Check your credit report regularly\n• Avoid multiple credit applications",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        suggestions: [
          "Check my credit score",
          "Show cards for low credit score",
          "How to build credit history?"
        ]
      };
    }

    if (input.includes('travel') || input.includes('airline') || input.includes('miles')) {
      return {
        id: Date.now().toString(),
        text: "For travel, I recommend the HDFC Regalia Credit Card. Here's why:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'card_recommendation',
        cardRecommendation: {
          name: 'HDFC Regalia Credit Card',
          bank: 'HDFC Bank',
          reason: 'Best for travel and premium benefits',
          benefits: [
            '12x reward points on travel',
            'Airport lounge access',
            'Travel insurance coverage',
            'Concierge services'
          ]
        },
        suggestions: [
          "Apply for this card",
          "Show more travel cards",
          "Compare travel benefits"
        ]
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      text: "I understand you're asking about credit cards. Could you please be more specific? I can help you with:\n\n• Finding the best card for your needs\n• Comparing different cards\n• Understanding rewards and benefits\n• Credit score improvement tips\n• Application guidance",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
      suggestions: [
        "Find best card for me",
        "Compare popular cards",
        "How do rewards work?",
        "Credit score tips"
      ]
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleQuickAction = (query: string) => {
    setInputValue(query);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-gradient-primary">
              <Bot className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">AI Credit Assistant</h1>
              <p className="text-muted-foreground">Your personal credit card expert</p>
            </div>
            <Badge className="ml-auto bg-green-100 text-green-800">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat with AI Assistant
                </CardTitle>
                <CardDescription>
                  Ask me anything about credit cards, rewards, or financial advice
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                          <div className={`flex items-start gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`p-2 rounded-full ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                              {message.sender === 'user' ? (
                                <User className="w-4 h-4" />
                              ) : (
                                <Bot className="w-4 h-4" />
                              )}
                            </div>
                            
                            <div className={`rounded-lg p-3 ${
                              message.sender === 'user' 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted'
                            }`}>
                              <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                              
                              {/* Card Recommendation */}
                              {message.type === 'card_recommendation' && message.cardRecommendation && (
                                <Card className="mt-3 bg-background/50">
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">{message.cardRecommendation.name}</CardTitle>
                                    <CardDescription className="text-xs">{message.cardRecommendation.bank}</CardDescription>
                                  </CardHeader>
                                  <CardContent className="pt-0">
                                    <p className="text-xs mb-2">{message.cardRecommendation.reason}</p>
                                    <ul className="text-xs space-y-1">
                                      {message.cardRecommendation.benefits.map((benefit, index) => (
                                        <li key={index} className="flex items-center gap-2">
                                          <div className="w-1 h-1 rounded-full bg-green-500" />
                                          {benefit}
                                        </li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                              )}
                              
                              {/* Suggestions */}
                              {message.suggestions && message.suggestions.length > 0 && (
                                <div className="mt-3 space-y-2">
                                  <p className="text-xs opacity-70">Quick suggestions:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {message.suggestions.map((suggestion, index) => (
                                      <Button
                                        key={index}
                                        variant="outline"
                                        size="sm"
                                        className="text-xs"
                                        onClick={() => handleSuggestionClick(suggestion)}
                                      >
                                        {suggestion}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-full bg-muted">
                            <Bot className="w-4 h-4" />
                          </div>
                          <div className="bg-muted rounded-lg p-3">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              
              {/* Input Area */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask me about credit cards..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!inputValue.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Common queries and tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleQuickAction(action.query)}
                  >
                    <action.icon className="w-4 h-4 mr-2" />
                    {action.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">💡 Pro Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <p className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    Use specific spending categories for better recommendations
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    Ask about credit score impact before applying
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    Compare annual fees vs rewards to find the best value
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
