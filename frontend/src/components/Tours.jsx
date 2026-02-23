import React from 'react';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { Button } from './ui/button';

const Tours = ({ data }) => {
  return (
    <section className="py-16 md:py-24 bg-white" id="tours">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-6">
            <span className="bg-[#151515] text-white px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider">
              Live Shows
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Upcoming Tours
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Join me live for an unforgettable sonic experience
          </p>
        </div>
        
        {/* Tours List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {data.tours.map((tour, index) => (
            <div 
              key={tour.id}
              className="bg-gray-50 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Left Side - Event Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-[#ffd1e7] text-black rounded-lg p-3 flex items-center justify-center min-w-[60px]">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-mono uppercase tracking-wider text-gray-500">
                        {tour.date}
                      </div>
                      <div className="text-xl font-semibold text-black">
                        {tour.venue}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-[72px] text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{tour.location}</span>
                  </div>
                </div>
                
                {/* Right Side - Status & Button */}
                <div className="flex items-center gap-4 md:flex-col md:items-end">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-4 h-4 text-gray-500" />
                    <span className={`text-xs font-mono uppercase tracking-wider ${
                      tour.status === 'Sold Out' ? 'text-red-500' : 
                      tour.status === 'Presale' ? 'text-[#d987ff]' : 
                      'text-green-600'
                    }`}>
                      {tour.status}
                    </span>
                  </div>
                  
                  <Button 
                    className={`${
                      tour.status === 'Sold Out' 
                        ? 'bg-gray-400 cursor-not-allowed hover:bg-gray-400' 
                        : 'bg-black hover:bg-gray-800'
                    } text-white px-6 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 min-h-[40px]`}
                    disabled={tour.status === 'Sold Out'}
                  >
                    {tour.status === 'Sold Out' ? 'Sold Out' : 'Get Tickets'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View All Link */}
        <div className="text-center mt-12">
          <button className="text-black hover:text-[#d987ff] text-lg font-semibold underline transition-colors duration-300">
            View All Tour Dates →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Tours;
