import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import UserSelector from './UserSelector';

const Layout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-16' : 'md:ml-64'}`}>
        {/* Header with User Selector */}
        <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-semibold">FinanceGPT</h1>
              </div>
              <UserSelector />
            </div>
          </div>
        </header>
        
        {/* Main Content */}
        <main>
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
};

export default Layout;