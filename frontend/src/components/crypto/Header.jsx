import React from 'react';
import { Search, Bell, MessageCircle } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#1a2332] border-b border-gray-800 px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
            <span className="text-white text-lg">Z</span>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search coin name"
              className="w-full bg-[#0f1621] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>
        
        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button className="relative text-gray-400 hover:text-white transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
