import React from 'react';

const FeaturedCrypto = ({ cryptos }) => {
  return (
    <div className="px-4 py-4">
      <div className="grid grid-cols-3 gap-3">
        {cryptos.map((crypto) => (
          <div 
            key={crypto.id}
            className="bg-[#0f1621] rounded-lg p-4 border border-gray-800"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold text-sm">{crypto.pair}</span>
              <span className={`text-xs px-2 py-1 rounded ${
                crypto.isNegative ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
              }`}>
                {crypto.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">
              {crypto.price}
            </div>
            <div className="text-gray-500 text-xs">
              ≈ {crypto.usdPrice}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCrypto;
