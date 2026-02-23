import React from 'react';
import { Play } from 'lucide-react';

const Music = ({ data }) => {
  return (
    <section className="py-16 md:py-24 bg-[#151515]" id="music">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-6">
            <span className="bg-[#ffd1e7] text-black px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider">
              Discography
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Latest Releases
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Explore a collection of sonic journeys crafted with passion and precision
          </p>
        </div>
        
        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {data.albums.map((album) => (
            <div 
              key={album.id}
              className="group relative rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              style={{ backgroundColor: album.bgColor, color: album.textColor }}
            >
              {/* Album Image */}
              <div className="aspect-square overflow-hidden">
                <img 
                  src={album.image} 
                  alt={album.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider opacity-60">
                    {album.type} • {album.year}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-semibold mb-2 group-hover:underline">
                  {album.title}
                </h3>
                
                <p className="text-sm md:text-base opacity-70 mb-4 leading-relaxed">
                  {album.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {album.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="bg-black bg-opacity-20 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Play Button */}
                <button 
                  className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:bg-opacity-80"
                  style={album.textColor === '#ffffff' ? { backgroundColor: 'white', color: 'black' } : {}}
                >
                  <Play className="w-3 h-3" />
                  Play
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Music;
