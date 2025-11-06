import React from 'react';
import { Heart, Coffee, Star, Users, Clock, Zap } from 'lucide-react';
import im1 from '../assets/img1.png';
import im2 from '../assets/img2.png';
import im3 from '../assets/img3.png';

const About = () => {
  return (
    <div id="about" className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-800 to-amber-700 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2070&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Floating Coffee Beans Animation */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 8}s`,
            }}
          >
            <div className="w-4 h-6 bg-amber-300 rounded-full rotate-45 shadow-lg"></div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] px-8 py-4 rounded-full text-lg font-bold shadow-2xl mb-8 transform hover:scale-105 transition-all duration-300 border-2 border-[#F4C27F] group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <Zap className="h-6 w-6 fill-current mr-3 animate-pulse" />
            <span className="relative z-10">Our Coffee Legacy</span>
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-bold text-amber-50 mb-6 bg-gradient-to-r from-amber-200 to-amber-100 bg-clip-text text-transparent">
            About Coffee Haven
          </h1>
          
          <p className="text-xl text-amber-200 max-w-3xl mx-auto leading-relaxed font-light">
            Where passion for perfect coffee meets exceptional service. 
            We've been crafting memorable coffee experiences since 2010.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-20">

          {/* Left - Journey */}
          <div className="bg-gradient-to-br from-amber-800/80 to-amber-900/90 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 shadow-2xl">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-[#D4A574] to-[#E8B98A] p-3 rounded-xl mr-4">
                <Clock className="h-8 w-8 text-[#3E1F00]" />
              </div>
              <h2 className="text-3xl font-bold text-amber-50">Our Journey</h2>
            </div>

            <div className="space-y-6">
              {[
                { year: "2010", text: "Started with a single coffee cart in downtown" },
                { year: "2015", text: "Opened our first flagship store" },
                { year: "2020", text: "Expanded to 15+ locations nationwide" },
                { year: "2024", text: "Serving 1000+ customers daily" },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-amber-600 w-3 h-3 rounded-full mt-2"></div>
                  <div>
                    <h3 className="text-amber-300 font-bold text-lg">{item.year}</h3>
                    <p className="text-amber-200">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Middle - Coffee Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-800/90 to-amber-900/80 rounded-2xl p-8 border border-amber-500/20 shadow-2xl h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-6 animate-bounce-slow">☕</div>
                <h3 className="text-2xl font-bold text-amber-50 mb-4">The Perfect Blend</h3>
                <p className="text-amber-200">Of tradition and innovation</p>
                <div className="absolute inset-8 border-2 border-amber-500/30 rounded-full animate-ping-slow"></div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] p-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">14+</p>
              <p className="text-sm font-semibold">Years</p>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-amber-600 border border-amber-400 p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-2">
                <Star className="h-6 w-6 fill-amber-300 text-amber-300" />
                <span className="font-bold text-amber-50">4.8/5</span>
              </div>
            </div>
          </div>

          {/* Right - Values */}
          <div className="bg-gradient-to-br from-amber-800/80 to-amber-900/90 rounded-2xl p-8 border border-amber-500/20 shadow-2xl">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-[#D4A574] to-[#E8B98A] p-3 rounded-xl mr-4">
                <Heart className="h-8 w-8 text-[#3E1F00]" />
              </div>
              <h2 className="text-3xl font-bold text-amber-50">Our Promise</h2>
            </div>

            {[
              { icon: Coffee, title: "Premium Quality", desc: "Ethically sourced beans" },
              { icon: Users, title: "Expert Craftsmanship", desc: "Trained baristas" },
              { icon: Zap, title: "Innovation", desc: "Constantly evolving" },
              { icon: Star, title: "Excellence", desc: "In every detail" },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="flex items-center space-x-3 p-4 bg-amber-700/30 rounded-xl border border-amber-500/20 mb-3">
                <Icon className="h-6 w-6 text-amber-300" />
                <div>
                  <h4 className="text-amber-50 font-semibold">{title}</h4>
                  <p className="text-amber-200 text-sm">{desc}</p>
                    
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section with Images */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-amber-50 mb-4">The Brew Masters</h2>
          <p className="text-xl text-amber-200 max-w-2xl mx-auto mb-12">
            Passionate artisans dedicated to perfecting your coffee experience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Michael Rodriguez", 
                role: "Head Barista", 
                exp: "8 years", 
                img: im1, 
                specialty: "Latte Art",
                description: "Michael creates stunning latte art that turns every cup into a masterpiece."
              },
              { 
                name: "Sarah Chen", 
                role: "Coffee Roaster", 
                exp: "6 years", 
                img: im2, 
                specialty: "Bean Selection",
                description: "Sarah travels worldwide to source the finest coffee beans for our blends."
              },
              { 
                name: "David Kim", 
                role: "Pastry Chef", 
                exp: "7 years", 
                img: im3, 
                specialty: "Fresh Baking",
                description: "David bakes fresh pastries daily that perfectly complement our coffee."
              },
            ].map((member, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-amber-800/80 to-amber-900/90 rounded-2xl p-6 border border-amber-500/20 shadow-2xl group hover:-translate-y-3 transition-all duration-500 relative overflow-hidden"
              >
                {/* Image Container */}
                <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-amber-500/40 group-hover:border-amber-400/60 transition-all duration-300 shadow-lg">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 "
                  />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-amber-50 mb-2">{member.name}</h3>
                <p className="text-amber-300 font-semibold mb-3">{member.role}</p>
                
                {/* Specialties */}
                <div className="flex items-center justify-center space-x-4 text-sm text-amber-400 mb-4">
                  <span className="bg-amber-700/50 px-3 py-1 rounded-full">{member.exp}</span>
                  <span className="bg-amber-700/50 px-3 py-1 rounded-full">{member.specialty}</span>
                </div>
                
                {/* Description */}
                <p className="text-amber-200 text-sm leading-relaxed mb-4">
                  {member.description}
                </p>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-amber-500/0 rounded-2xl group-hover:border-amber-500/30 transition-all duration-500"></div>
                
                {/* Background Pattern on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/0 via-amber-600/0 to-amber-600/0 group-hover:from-amber-600/10 group-hover:via-amber-600/5 group-hover:to-amber-600/10 transition-all duration-500 rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-amber-800/80 to-amber-900/90 rounded-2xl p-8 border border-amber-500/20 shadow-2xl">
            <h3 className="text-2xl font-bold text-amber-50 mb-4">Our Mission</h3>
            <p className="text-amber-200 leading-relaxed">
              To create a welcoming space where coffee lovers can enjoy exceptional brews, 
              connect with others, and experience the art of coffee making. We believe every 
              cup tells a story, and we're dedicated to making yours unforgettable.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-amber-800/80 to-amber-900/90 rounded-2xl p-8 border border-amber-500/20 shadow-2xl">
            <h3 className="text-2xl font-bold text-amber-50 mb-4">Sustainability</h3>
            <p className="text-amber-200 leading-relaxed">
              We're committed to sustainable practices, from ethically sourcing our beans 
              to using eco-friendly packaging. Our partnerships with local farmers ensure 
              fair trade and support for coffee-growing communities worldwide.
            </p>
          </div>
        </div>

      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0) rotate(45deg); 
          } 
          50% { 
            transform: translateY(-20px) rotate(45deg); 
          } 
        }
        @keyframes ping-slow {
          0% { 
            transform: scale(1); 
            opacity: 0.3; 
          } 
          75%, 100% { 
            transform: scale(2); 
            opacity: 0; 
          } 
        }
        @keyframes bounce-slow {
          0%, 100% { 
            transform: translateY(0); 
          } 
          50% { 
            transform: translateY(-10px); 
          } 
        }
        .animate-float { 
          animation: float 8s ease-in-out infinite; 
        }
        .animate-ping-slow { 
          animation: ping-slow 3s ease-in-out infinite; 
        }
        .animate-bounce-slow { 
          animation: bounce-slow 3s ease-in-out infinite; 
        }
      `}</style>
    </div>
  );
};

export default About;