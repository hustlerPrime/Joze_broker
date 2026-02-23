import React from 'react';

const About = ({ data }) => {
  return (
    <section className="py-16 md:py-24 bg-white" id="about">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Image Side */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden">
                <img 
                  src={data.aboutImage} 
                  alt="Artist performing"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#d987ff] rounded-lg -z-10 hidden md:block"></div>
            </div>
          </div>
          
          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <div className="inline-block mb-6">
              <span className="bg-[#151515] text-white px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider">
                About
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Creating Sonic
              <span className="block text-[#d987ff]">Experiences</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              {data.bio}
            </p>
            
            <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
              {data.bioExtended}
            </p>
            
            {/* Small Image Grid */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="aspect-square bg-[#ffd1e7] rounded-lg overflow-hidden">
                <img 
                  src={data.studioImage} 
                  alt="Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-[#88a2ff] rounded-lg flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <div className="text-3xl font-bold">5+</div>
                  <div className="text-xs uppercase font-mono tracking-wider">Years</div>
                </div>
              </div>
              <div className="aspect-square bg-[#f6fd87] rounded-lg flex items-center justify-center">
                <div className="text-center text-black p-4">
                  <div className="text-3xl font-bold">100+</div>
                  <div className="text-xs uppercase font-mono tracking-wider">Shows</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
