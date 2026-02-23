import React from 'react';
import { Button } from './ui/button';
import { Play, Music } from 'lucide-react';

const Hero = ({ data }) => {
  return (
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${data.heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Small tag */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-[#ffd1e7] text-black px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider">
              <Music className="w-3 h-3" />
              Electronic Artist
            </span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase text-white mb-6 tracking-tight leading-none">
            {data.name}
          </h1>
          
          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl text-white opacity-80 mb-12 font-light">
            {data.tagline}
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12 text-white">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#ffd1e7]">{data.stats.monthlyListeners}</div>
              <div className="text-sm md:text-base opacity-70 uppercase tracking-wider font-mono">Monthly Listeners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#88a2ff]">{data.stats.totalStreams}</div>
              <div className="text-sm md:text-base opacity-70 uppercase tracking-wider font-mono">Total Streams</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#f6fd87]">{data.stats.countries}</div>
              <div className="text-sm md:text-base opacity-70 uppercase tracking-wider font-mono">Countries</div>
            </div>
          </div>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm font-mono uppercase tracking-wider rounded-full transition-all duration-300 min-h-[44px]"
            >
              <Play className="w-4 h-4 mr-2" />
              Listen Now
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 text-sm font-mono uppercase tracking-wider rounded-full transition-all duration-300 min-h-[44px]"
            >
              View Tour Dates
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2 opacity-60">
          <div className="w-1 h-3 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
