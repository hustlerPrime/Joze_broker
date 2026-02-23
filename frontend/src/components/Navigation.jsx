import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Music, Menu, X } from 'lucide-react';

const Navigation = ({ artistName }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Music', href: '#music' },
    { label: 'Tours', href: '#tours' },
    { label: 'Contact', href: '#contact' }
  ];
  
  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black bg-opacity-95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-white hover:text-[#ffd1e7] transition-colors duration-300">
            <Music className="w-6 h-6" />
            <span className="text-xl font-bold uppercase tracking-tight hidden sm:inline">
              {artistName}
            </span>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white hover:text-[#ffd1e7] transition-colors duration-300 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button 
              className="bg-white text-black hover:bg-[#ffd1e7] px-6 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300"
            >
              Listen Now
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white hover:text-[#ffd1e7] transition-colors duration-300 text-base py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button 
                className="bg-white text-black hover:bg-[#ffd1e7] px-6 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 mt-2"
              >
                Listen Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
