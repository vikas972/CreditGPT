import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CreditCard, BarChart3, Gift, MessageCircle, Bell, User, Newspaper, Settings, LogOut, TrendingUp, BookOpen, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import Logo from './Logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const navItems = [
    { icon: Home, path: '/home', label: 'Home' },
    { icon: CreditCard, path: '/cards', label: 'Cards' },
    { icon: BarChart3, path: '/compare', label: 'Compare' },
    { icon: TrendingUp, path: '/dashboard', label: 'Dashboard' },
    { icon: Gift, path: '/rewards', label: 'Rewards' },
    { icon: MessageCircle, path: '/chat', label: 'AI Assistant' },
    { icon: Newspaper, path: '/news', label: 'News' },
    { icon: BookOpen, path: '/library', label: 'Library' },
    { icon: Bell, path: '/notifications', label: 'Notifications' },
    { icon: User, path: '/profile', label: 'Profile' },
    { icon: Settings, path: '/settings', label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggle}
        className="md:hidden fixed top-4 left-4 z-50 h-10 w-10 bg-card/95 backdrop-blur-lg border border-border shadow-lg"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Sidebar */}
      <aside className={cn(
        "flex flex-col fixed left-0 top-0 h-full bg-card/95 backdrop-blur-lg border-r border-border z-40 transition-all duration-300 shadow-lg",
        // Desktop: always visible, collapsible
        "md:translate-x-0",
        // Mobile: hidden by default, shown when not collapsed
        collapsed ? "-translate-x-full md:translate-x-0" : "translate-x-0",
        collapsed ? "w-16" : "w-64"
      )}>
        {/* Header with Logo and Toggle Button */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {!collapsed && <Logo size="md" />}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="h-8 w-8 ml-auto"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl transition-all font-medium group',
                  collapsed ? 'justify-center' : 'px-4',
                  isActive
                    ? 'bg-gradient-primary text-primary-foreground shadow-glow'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )
              }
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <Button 
            variant="ghost" 
            className={cn(
              "w-full transition-all",
              collapsed ? "justify-center px-2" : "justify-start"
            )}
            onClick={() => console.log('Logout')}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="ml-3">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {!collapsed && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default Sidebar;