import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };
  
  return (
    <section className="py-16 md:py-24 bg-[#151515]" id="contact">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-6">
            <span className="bg-[#ffd1e7] text-black px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider">
              <Mail className="w-3 h-3 inline mr-2" />
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Let's Collaborate
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            For bookings, collaborations, or just to say hello
          </p>
        </div>
        
        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Your Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-white bg-opacity-10 border-gray-600 text-white placeholder-gray-500 rounded-lg focus:border-[#ffd1e7] focus:ring-[#ffd1e7] transition-colors duration-300"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Your Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-white bg-opacity-10 border-gray-600 text-white placeholder-gray-500 rounded-lg focus:border-[#ffd1e7] focus:ring-[#ffd1e7] transition-colors duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-mono uppercase tracking-wider text-gray-400 mb-2">
                Subject *
              </label>
              <Input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                required
                className="bg-white bg-opacity-10 border-gray-600 text-white placeholder-gray-500 rounded-lg focus:border-[#ffd1e7] focus:ring-[#ffd1e7] transition-colors duration-300"
                placeholder="Booking Inquiry / Collaboration / General"
              />
            </div>
            
            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-mono uppercase tracking-wider text-gray-400 mb-2">
                Message *
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="bg-white bg-opacity-10 border-gray-600 text-white placeholder-gray-500 rounded-lg focus:border-[#ffd1e7] focus:ring-[#ffd1e7] transition-colors duration-300 resize-none"
                placeholder="Tell me about your project or inquiry..."
              />
            </div>
            
            {/* Submit Button */}
            <div className="text-center pt-4">
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="bg-white text-black hover:bg-[#ffd1e7] px-8 py-6 text-sm font-mono uppercase tracking-wider rounded-full transition-all duration-300 min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
