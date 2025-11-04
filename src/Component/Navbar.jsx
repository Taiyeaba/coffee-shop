'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Coffee, Star, LogIn } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Reviews', href: '#reviews' },
  ];

  // Fixed scroll function - Always scroll to top for home
  const scrollToSection = (href) => {
    if (href === '#home') {
      // Home e click korle directly top e niye jabe
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      // Other sections e smoothly scroll korbe
      const element = document.querySelector(href);
      if (element) {
        const offsetTop = element.offsetTop - 80; // Navbar height adjust
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  };

  // Handle scroll and update active link
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      const windowHeight = window.innerHeight;
      
      // Home section detection
      if (scrollY < windowHeight * 0.5) {
        setActiveLink('#home');
        return;
      }

      // Other sections detection
      const sections = navLinks.map(link => link.href.substring(1));
      sections.forEach(section => {
        if (section === 'home') return;
        
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop - 100;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollY >= offsetTop && scrollY < offsetBottom) {
            setActiveLink(`#${section}`);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-[#3E2723] via-[#5D4037] to-[#8B6B61] text-white sticky top-0 z-50 shadow-xl border-b border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo - Left */}
          <div className="flex items-center space-x-3 lg:-ml-20">
            <div 
              className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#D4A574] to-[#B8864B] rounded-full shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => scrollToSection('#home')}
            >
              <Coffee className="h-6 w-6 text-[#3E1F00]" />
            </div>
            <span 
              className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-amber-100 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => scrollToSection('#home')}
            >
              Coffee Haven
            </span>
          </div>

          {/* Desktop Menu - Center */}
          <div className="hidden md:flex flex-1 justify-center space-x-8 font-medium">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <button
                  key={link.label}
                  onClick={() => {
                    setActiveLink(link.href);
                    scrollToSection(link.href);
                  }}
                  className="relative group px-3 py-2 transition-all duration-300 cursor-pointer"
                >
                  <span
                    className={`text-amber-50 font-semibold transition-all duration-300 ${
                      isActive ? 'text-amber-200' : 'group-hover:text-amber-200'
                    }`}
                  >
                    {link.label}
                  </span>

                  {/* Active indicator */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#D4A574] to-[#F4C27F] transition-all duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  ></div>

                  {/* Reviews badge */}
                  {link.label === 'Reviews' && (
                    <span className="absolute -top-2 -right-6 bg-gradient-to-r from-[#F4C27F] to-[#D4A574] text-[#5C3317] text-xs font-bold px-2 py-1 rounded-full flex items-center justify-center shadow-md">
                      <Star className="h-3 w-3 fill-current mr-1" />
                      <span>4.8</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Login Button - Right */}
          <div className="hidden md:flex lg:-mr-20">
            <button
              onClick={() => scrollToSection('#login')}
              className="flex items-center bg-gradient-to-r from-[#D4A574] to-[#E8B98A] hover:from-[#E8B98A] hover:to-[#F4C27F] text-[#3E1F00] px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
            >
              <LogIn className="h-4 w-4" /> 
              <span>Login</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => scrollToSection('#login')}
              className="bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 shadow-md cursor-pointer"
            >
              <LogIn className="h-4 w-4" /> 
              <span>Login</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-lg bg-amber-900/30 text-amber-200 hover:text-white hover:bg-amber-900/50 transition-all duration-300 shadow-md"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-[#5D4037] to-[#4E342E] border-t border-amber-900/30 shadow-2xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <button
                  key={link.label}
                  onClick={() => {
                    setActiveLink(link.href);
                    scrollToSection(link.href);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-4 py-4 rounded-xl text-lg font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-900/30 to-amber-800/20 text-amber-200 border-l-4 border-[#D4A574]'
                      : 'text-amber-100 hover:bg-amber-900/20 hover:text-amber-200'
                  }`}
                >
                  <span>{link.label}</span>

                  {/* Reviews badge */}
                  {link.label === 'Reviews' && (
                    <span className="bg-gradient-to-r from-[#F4C27F] to-[#D4A574] text-[#5C3317] text-xs font-bold px-3 py-2 rounded-full flex items-center justify-center shadow-md">
                      <Star className="h-3 w-3 fill-current mr-1" />
                      <span>4.8</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;