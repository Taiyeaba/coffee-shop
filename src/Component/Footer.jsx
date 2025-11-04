'use client';

import React from 'react';
import { Coffee, MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#2C1810] via-[#4A2C1D] to-[#6B4C3A] text-white border-t border-amber-900/40">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#D4A574] to-[#B8864B] rounded-full shadow-lg hover:shadow-amber-900/20 hover:scale-105 transition-all duration-300">
                <Coffee className="h-7 w-7 text-[#3E1F00]" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-amber-100 bg-clip-text text-transparent">
                Coffee Haven
              </span>
            </div>
            <p className="text-amber-100/90 text-base leading-relaxed mb-6">
              Crafting the perfect cup of coffee since 2010. Experience the rich aroma and authentic taste that makes every moment special.
            </p>
            <div className="flex space-x-3">
              {[Facebook, Twitter, Instagram].map((Icon, index) => (
                <button
                  key={index}
                  className="p-3 bg-amber-900/20 rounded-xl hover:bg-gradient-to-br hover:from-[#D4A574] hover:to-[#B8864B] hover:scale-110 transition-all duration-300 group shadow-md"
                >
                  <Icon className="h-5 w-5 text-amber-200 group-hover:text-[#3E1F00]" />
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-amber-200 mb-6 pb-2 border-b border-amber-900/30">
              Get In Touch
            </h3>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  text: '123 Coffee Street, Brew District\nNew York, NY 10001'
                },
                {
                  icon: Phone,
                  text: '+1 (555) 123-4567'
                },
                {
                  icon: Mail,
                  text: 'hello@coffeehaven.com'
                },
                {
                  icon: Clock,
                  text: 'Mon - Sun: 6:00 AM - 10:00 PM'
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 group hover:translate-x-1 transition-transform duration-300">
                  <div className="p-2 bg-amber-900/20 rounded-lg mt-1 group-hover:bg-amber-900/40 transition-colors duration-300">
                    <item.icon className="h-4 w-4 text-amber-300" />
                  </div>
                  <p className="text-amber-100/90 text-base leading-relaxed whitespace-pre-line">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-amber-200 mb-6 pb-2 border-b border-amber-900/30">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                'Our Menu', 'About Us', 'Gallery', 'Careers',
                'Privacy Policy', 'Terms of Service', 'FAQs', 'Contact'
              ].map((link, index) => (
                <button
                  key={index}
                  className="text-amber-100/90 text-base text-left hover:text-amber-200 hover:translate-x-2 transition-all duration-300 cursor-pointer py-2 px-2 rounded-lg hover:bg-amber-900/20"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-amber-200 mb-6 pb-2 border-b border-amber-900/30">
              Stay Updated
            </h3>
            <p className="text-amber-100/90 text-base mb-4 leading-relaxed">
              Subscribe for exclusive offers, new flavors, and coffee tips!
            </p>
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-amber-900/10 border border-amber-900/30 rounded-xl text-amber-100 placeholder-amber-300/70 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-base backdrop-blur-sm"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-[#D4A574] to-[#B8864B] hover:from-[#E8B98A] hover:to-[#D4A574] text-[#3E1F00] font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-900/30">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-900/40 bg-[#2C1810]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="flex items-center space-x-2 text-amber-200/80 text-sm">
              <span>© {currentYear} Coffee Haven. Made with</span>
              <Heart className="h-4 w-4 text-rose-400 fill-current" />
              <span>for coffee lovers</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-amber-200/80 hover:text-amber-200 transition-colors duration-300 cursor-pointer hover:underline">
                Privacy
              </button>
              <button className="text-amber-200/80 hover:text-amber-200 transition-colors duration-300 cursor-pointer hover:underline">
                Terms
              </button>
              <button className="text-amber-200/80 hover:text-amber-200 transition-colors duration-300 cursor-pointer hover:underline">
                Sitemap
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;