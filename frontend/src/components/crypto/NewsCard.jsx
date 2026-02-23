import React from 'react';
import { Bitcoin, Coins } from 'lucide-react';

const NewsCard = ({ headline }) => {
  return (
    <div className="px-4 py-4">
      <div className="bg-[#0f1621] rounded-lg p-6 relative overflow-hidden">
        {/* ZOOMEX Logo */}
        <div className="mb-4">
          <h2 className="text-3xl font-bold text-cyan-400 tracking-wider">ZOOMEX</h2>
        </div>
        
        {/* Headline */}
        <div className="relative z-10">
          <h3 className="text-yellow-400 font-bold text-lg md:text-xl leading-tight">
            {headline}
          </h3>
        </div>
        
        {/* Crypto Icons Background */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-3 opacity-80">
          <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center">
            <Coins className="w-10 h-10 text-gray-800" />
          </div>
          <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center">
            <Bitcoin className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
