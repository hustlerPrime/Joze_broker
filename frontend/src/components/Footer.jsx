import React from 'react';
import { Music, Instagram, Youtube, Cloud, Twitter } from 'lucide-react';

const Footer = ({ data }) => {
  const socialIcons = [
    { name: 'Spotify', url: data.socialLinks.spotify, Icon: Music },
    { name: 'Instagram', url: data.socialLinks.instagram, Icon: Instagram },
    { name: 'YouTube', url: data.socialLinks.youtube, Icon: Youtube },
    { name: 'SoundCloud', url: data.socialLinks.soundcloud, Icon: Cloud },
    { name: 'Twitter', url: data.socialLinks.twitter, Icon: Twitter }
  ];
  
  return (
    <footer className="bg-black text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-8 h-8 text-[#ffd1e7]" />
              <span className="text-2xl font-bold uppercase tracking-tight">{data.name}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating immersive electronic music experiences that transcend boundaries and connect souls.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-gray-300">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#ffd1e7] transition-colors duration-300 text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#music" className="text-gray-400 hover:text-[#ffd1e7] transition-colors duration-300 text-sm">
                  Music
                </a>
              </li>
              <li>
                <a href="#tours" className="text-gray-400 hover:text-[#ffd1e7] transition-colors duration-300 text-sm">
                  Tour Dates
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#ffd1e7] transition-colors duration-300 text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-gray-300">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get notified about new releases and tour dates.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white bg-opacity-10 border border-gray-600 text-white placeholder-gray-500 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#ffd1e7] transition-colors duration-300"
              />
              <button className="bg-[#ffd1e7] text-black px-6 py-2 rounded-full text-xs font-mono uppercase tracking-wider hover:bg-opacity-90 transition-all duration-300">
                Join
              </button>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-800 mb-8"></div>
        
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialIcons.map((social) => {
              const IconComponent = social.Icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white bg-opacity-10 hover:bg-[#ffd1e7] text-white hover:text-black rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label={social.name}
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              );
            })}
          </div>
          
          {/* Copyright */}
          <div className="text-gray-500 text-sm text-center md:text-right">
            <p>© 2025 {data.name}. All rights reserved.</p>
            <p className="mt-1">
              <a href="#" className="hover:text-[#ffd1e7] transition-colors duration-300">Privacy Policy</a>
              {' • '}
              <a href="#" className="hover:text-[#ffd1e7] transition-colors duration-300">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
