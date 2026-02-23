import React, { useState } from 'react';
import { Home, TrendingUp, Repeat, Wallet } from 'lucide-react';

const BottomNav = () => {
  const [active, setActive] = useState('home');
  
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'market', label: 'Market', icon: TrendingUp },
    { id: 'trade', label: 'Trade', icon: Repeat },
    { id: 'assets', label: 'Assets', icon: Wallet }
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0f1621] border-t border-gray-800 z-50">
      <div className="grid grid-cols-4 max-w-7xl mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                active === item.id 
                  ? 'text-cyan-400' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <IconComponent className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
