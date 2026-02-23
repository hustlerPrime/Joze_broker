import React, { useState } from 'react';

const TradingList = ({ pairs }) => {
  const [activeTab, setActiveTab] = useState('hot');
  
  return (
    <div className="px-4 py-6 pb-24">
      {/* Tabs */}
      <div className="flex gap-6 mb-6 border-b border-gray-800">
        <button
          onClick={() => setActiveTab('hot')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'hot' 
              ? 'text-cyan-400' 
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Hot
          {activeTab === 'hot' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('gainers')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'gainers' 
              ? 'text-cyan-400' 
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Gainers
          {activeTab === 'gainers' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('new')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'new' 
              ? 'text-cyan-400' 
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          New
          {activeTab === 'new' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"></div>
          )}
        </button>
      </div>
      
      {/* Table Header */}
      <div className="grid grid-cols-3 gap-4 mb-4 px-2">
        <div className="text-gray-500 text-xs">Trading pair</div>
        <div className="text-gray-500 text-xs text-right">Latest price</div>
        <div className="text-gray-500 text-xs text-right">24h change</div>
      </div>
      
      {/* Trading Pairs List */}
      <div className="space-y-3">
        {pairs.map((pair, index) => (
          <div 
            key={index}
            className="grid grid-cols-3 gap-4 items-center px-2 py-3 hover:bg-[#0f1621] rounded-lg transition-colors cursor-pointer"
          >
            <div className="text-white font-medium text-sm">
              {pair.pair}
            </div>
            <div className="text-white text-right font-semibold">
              {pair.price}
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                pair.isNegative 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'bg-green-500/20 text-green-400'
              }`}>
                {pair.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TradingList;
