import React from 'react';

const Banner = () => {
  return (
    <div className="px-4 py-4">
      <div className="w-full rounded-lg overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80" 
          alt="Racing Banner"
          className="w-full h-32 md:h-48 object-cover"
        />
      </div>
    </div>
  );
};

export default Banner;
