import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Calendar, Target, Award, ChevronRight, Flame, Activity } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const ProgressPage: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', value: 85, hours: 2.5 },
    { day: 'Tue', value: 70, hours: 2.0 },
    { day: 'Wed', value: 90, hours: 2.8 },
    { day: 'Thu', value: 75, hours: 2.2 },
    { day: 'Fri', value: 95, hours: 3.0 },
    { day: 'Sat', value: 60, hours: 1.5 },
    { day: 'Sun', value: 80, hours: 2.3 },
  ];

  const monthlyStats = [
    { metric: 'Total Hours', value: '87h', change: '+12%', icon: Calendar },
    { metric: 'Goals Hit', value: '23/30', change: '+8%', icon: Target },
    { metric: 'Best Streak', value: '15 days', change: '+3 days', icon: Flame },
    { metric: 'Completion Rate', value: '89%', change: '+5%', icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Progress Overview</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Current Streak Banner */}
        <Card className="p-6 mb-6 bg-gradient-primary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-6 h-6" />
                <span className="text-2xl font-bold">15 Day Streak!</span>
              </div>
              <p className="opacity-90">You're on fire! Keep going to reach your monthly goal.</p>
            </div>
            <Award className="w-16 h-16 opacity-20" />
          </div>
        </Card>

        {/* Weekly Activity */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">This Week's Activity</h2>
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-muted rounded-t-lg relative flex items-end" style={{ height: '100%' }}>
                    <div 
                      className="w-full bg-gradient-primary rounded-t-lg transition-all hover:opacity-90"
                      style={{ height: `${day.value}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium">{day.day}</span>
                  <span className="text-xs text-muted-foreground">{day.hours}h</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm pt-4 border-t">
              <span className="text-muted-foreground">Total: 16.3 hours</span>
              <span className="text-primary font-medium">↑ 23% from last week</span>
            </div>
          </div>
        </Card>

        {/* Monthly Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {monthlyStats.map((stat) => (
            <Card key={stat.metric} className="p-4 hover:shadow-card transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <stat.icon className="w-5 h-5 text-primary" />
                <span className="text-xs text-accent-green font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.metric}</div>
            </Card>
          ))}
        </div>

        {/* Goals Progress */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Goal Progress</h2>
            <Button variant="link" size="sm">
              View All Goals
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'Financial Literacy', progress: 78, color: 'bg-accent-green' },
              { name: 'Web Development', progress: 65, color: 'bg-accent-blue' },
              { name: 'Fitness Journey', progress: 92, color: 'bg-accent-purple' },
              { name: 'Leadership Skills', progress: 45, color: 'bg-accent-orange' },
            ].map((goal) => (
              <div key={goal.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{goal.name}</span>
                  <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
};

export default ProgressPage;