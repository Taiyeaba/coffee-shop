

import { Coffee, Star, Clock, MapPin, ChevronRight, Heart, TrendingUp, Users } from 'lucide-react';

const Banner = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60"></div>
      </div>

      {/* Floating Coffee Beans with New Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          >
            <div className="w-3 h-5 bg-amber-800 rounded-full rotate-45 opacity-60 shadow-lg"></div>
          </div>
        ))}
      </div>

      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-amber-400 rounded-full animate-pulse-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-amber-500 rounded-full animate-ping-slow"></div>
        <div className="absolute bottom-1/4 left-3/4 w-20 h-20 bg-amber-300 rounded-full animate-bounce"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative w-full px-4 sm:px-6 lg:px-12 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="space-y-8 text-white lg:ml-36 lg:-mt-24">
          
          {/* Badge with Animation */}
          <div className="inline-flex items-center bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm animate-pulse hover:animate-none hover:scale-105 transition-transform duration-300">
            <Star className="h-5 w-5 fill-current mr-2 animate-spin-slow" />
            Rated 4.8/5 by 2000+ Coffee Lovers
          </div>

          {/* Heading */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              Every Sip is a
              <span className="block bg-gradient-to-r from-amber-300 to-amber-200 bg-clip-text text-transparent mt-3 animate-gradient">
                New Story
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-amber-100 max-w-2xl leading-relaxed font-light animate-fade-in-up">
              Discover the art of perfect coffee blending. From bean to cup, we craft experiences that awaken your senses and warm your soul.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:scale-105 transition-transform duration-300 animate-float-stat">
              <div className="bg-amber-600 p-3 rounded-xl shadow-lg animate-wiggle">
                <Coffee className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-amber-200 text-sm font-medium">Premium Blends</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:scale-105 transition-transform duration-300 animate-float-stat" style={{animationDelay: '0.2s'}}>
              <div className="bg-amber-600 p-3 rounded-xl shadow-lg animate-wiggle" style={{animationDelay: '0.3s'}}>
                <Star className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white">4.8</p>
                <p className="text-amber-200 text-sm font-medium">Customer Rating</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:scale-105 transition-transform duration-300 animate-float-stat" style={{animationDelay: '0.4s'}}>
              <div className="bg-amber-600 p-3 rounded-xl shadow-lg animate-wiggle" style={{animationDelay: '0.6s'}}>
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white">15+</p>
                <p className="text-amber-200 text-sm font-medium">Locations</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-amber-500/25 flex items-center justify-center space-x-3 animate-bounce-gentle">
              <span>Order Your Coffee</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg backdrop-blur-sm hover:scale-105 transform animate-pulse-border">
              Explore Menu
            </button>
          </div>

          {/* Opening Hours */}
          <div className="flex items-center space-x-4 text-amber-200 pt-6 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 max-w-md hover:scale-105 transition-transform duration-300 animate-slide-in-left">
            <div className="bg-amber-600 p-2 rounded-lg animate-ping-slow">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white">Open Today</p>
              <p className="text-amber-300">6:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Right Content - Enhanced with New Animations */}
        <div className="relative flex justify-center lg:mr-36 lg:-mt-14">

          {/* Main Coffee Showcase */}
          <div className="relative">
            
            {/* Featured Coffee Card */}
            <div className="relative bg-gradient-to-br from-amber-900/40 to-amber-800/20 backdrop-blur-md rounded-3xl p-8 border border-amber-600/30 shadow-2xl max-w-lg transform hover:scale-105 transition-all duration-500 animate-float-card">
              
              {/* Popular Badge */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1 z-10 shadow-lg animate-bounce">
                <TrendingUp className="h-4 w-4" />
                <span>Trending</span>
              </div>

              {/* Coffee Image Container */}
              <div className="relative bg-gradient-to-br from-amber-800 to-amber-900 rounded-2xl p-6 shadow-inner">
                <div className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl p-8 relative overflow-hidden">
                  
                  {/* Animated Coffee Cup */}
                  <div className="flex justify-center items-center">
                    <div className="relative w-64 h-64 animate-coffee-sway">
                      {/* Coffee Cup */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-40 bg-gradient-to-b from-amber-900 to-amber-800 rounded-b-2xl rounded-t-lg shadow-2xl">
                        {/* Animated Coffee Surface */}
                        <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 rounded-t-lg animate-coffee-swirl"></div>
                        
                        {/* Cup Rim */}
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-52 h-4 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full shadow-lg"></div>
                        
                        {/* Cup Handle */}
                        <div className="absolute top-12 -right-6 w-6 h-20 border-4 border-amber-300 rounded-full"></div>
                      </div>

                      {/* Enhanced Steam Effect */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        <div className="w-3 h-12 bg-white/30 rounded-full animate-steam-rise-1 shadow-lg"></div>
                        <div className="w-3 h-16 bg-white/40 rounded-full animate-steam-rise-2 shadow-lg"></div>
                        <div className="w-3 h-10 bg-white/25 rounded-full animate-steam-rise-3 shadow-lg"></div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Floating Ingredients */}
                  <div className="absolute top-4 left-8 w-4 h-6 bg-amber-900 rounded-full rotate-45 shadow-lg animate-float-ingredient-1"></div>
                  <div className="absolute top-12 right-12 w-5 h-7 bg-amber-800 rounded-full rotate-12 shadow-lg animate-float-ingredient-2"></div>
                  <div className="absolute bottom-8 left-20 w-4 h-6 bg-amber-900 rounded-full rotate-30 shadow-lg animate-float-ingredient-3"></div>
                </div>
              </div>

              {/* Coffee Details */}
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white animate-text-glow">Espresso Con Panna</h3>
                <p className="text-amber-200 mt-2 animate-fade-in-delay">Rich espresso topped with whipped cream</p>
                <div className="flex items-center justify-center mt-4 space-x-4">
                  <span className="text-3xl font-bold text-amber-300 animate-price-bounce">$4.99</span>
                  <div className="flex items-center space-x-1 animate-star-pulse">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                
                {/* Add to Favorites */}
                <button className="mt-4 group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 mx-auto hover:scale-105 animate-heart-beat">
                  <Heart className="h-5 w-5 group-hover:fill-red-400 group-hover:text-red-400 transition-colors duration-300 group-hover:animate-heart-pulse" />
                  <span>Add to Favorites</span>
                </button>
              </div>
            </div>

            {/* Interactive Coffee Stats */}
            <div className="absolute -bottom-8 -left-8 bg-gradient-to-br from-amber-600 to-amber-700 text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-amber-400/30 animate-stats-slide">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-amber-500 p-2 rounded-lg animate-stat-icon">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold animate-count-up">127</p>
                  <p className="text-amber-100 text-sm">Orders Today</p>
                </div>
              </div>
              <div className="w-full bg-amber-800 rounded-full h-2">
                <div className="bg-amber-300 h-2 rounded-full w-3/4 animate-progress-grow"></div>
              </div>
            </div>

            {/* Review Cards with Enhanced Animations */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm text-gray-800 p-6 rounded-2xl shadow-2xl max-w-xs border border-amber-200 animate-review-float">
              <div className="flex items-center justify-between mb-3">
                <div className="flex animate-star-twinkle">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center animate-avatar-spin">
                  <span className="text-xs font-bold text-amber-800">⭐</span>
                </div>
              </div>
              <p className="text-sm font-medium mb-3 leading-relaxed animate-text-reveal">
                "The best coffee experience I've ever had! Perfect blend every time."
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full animate-avatar-bounce"></div>
                <p className="text-xs text-gray-600 font-semibold">Sarah M.</p>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm text-gray-800 p-6 rounded-2xl shadow-2xl max-w-xs border border-amber-200 animate-review-float-delayed">
              <div className="flex items-center justify-between mb-3">
                <div className="flex animate-star-twinkle-delayed">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center animate-avatar-spin-slow">
                  <span className="text-xs font-bold text-amber-800">🔥</span>
                </div>
              </div>
              <p className="text-sm font-medium mb-3 leading-relaxed animate-text-reveal-delayed">
                "Amazing atmosphere and even better coffee. My daily go-to spot!"
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full animate-avatar-bounce-delayed"></div>
                <p className="text-xs text-gray-600 font-semibold">John D.</p>
              </div>
            </div>

            {/* Coffee of the Day Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg z-20 animate-badge-pulse">
              ☕ Coffee of the Day
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-scroll">
        <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-scroll-dot"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(45deg); }
          50% { transform: translateY(-20px) rotate(45deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.1); }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 1; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float-stat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes pulse-border {
          0%, 100% { border-color: rgb(251 191 36); }
          50% { border-color: rgb(245 158 11); }
        }
        @keyframes slide-in-left {
          from { transform: translateX(-50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes float-card {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        @keyframes coffee-sway {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          50% { transform: translateX(5px) rotate(0.5deg); }
        }
        @keyframes coffee-swirl {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        @keyframes steam-rise-1 {
          0% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { opacity: 0.8; transform: translateY(-20px) scale(1.1); }
          100% { transform: translateY(-40px) scale(1.3); opacity: 0; }
        }
        @keyframes steam-rise-2 {
          0% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { opacity: 0.6; transform: translateY(-25px) scale(1.2); }
          100% { transform: translateY(-50px) scale(1.4); opacity: 0; }
        }
        @keyframes steam-rise-3 {
          0% { transform: translateY(0) scale(1); opacity: 0.5; }
          50% { opacity: 0.7; transform: translateY(-15px) scale(1.05); }
          100% { transform: translateY(-35px) scale(1.2); opacity: 0; }
        }
        @keyframes float-ingredient-1 {
          0%, 100% { transform: translateY(0) rotate(45deg); }
          50% { transform: translateY(-15px) rotate(45deg); }
        }
        @keyframes float-ingredient-2 {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-20px) rotate(12deg); }
        }
        @keyframes float-ingredient-3 {
          0%, 100% { transform: translateY(0) rotate(30deg); }
          50% { transform: translateY(-10px) rotate(30deg); }
        }
        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 5px rgba(251, 191, 36, 0.5); }
          50% { text-shadow: 0 0 20px rgba(251, 191, 36, 0.8), 0 0 30px rgba(251, 191, 36, 0.6); }
        }
        @keyframes fade-in-delay {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes price-bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes star-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes heart-beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes heart-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
        @keyframes stats-slide {
          from { transform: translateX(-50px) translateY(50px); opacity: 0; }
          to { transform: translateX(0) translateY(0); opacity: 1; }
        }
        @keyframes stat-icon {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes count-up {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes progress-grow {
          from { width: 0%; }
          to { width: 75%; }
        }
        @keyframes review-float {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes star-twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes avatar-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes text-reveal {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes avatar-bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes review-float-delayed {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes star-twinkle-delayed {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes avatar-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes text-reveal-delayed {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes avatar-bounce-delayed {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes badge-pulse {
          0%, 100% { transform: translateX(-50%) scale(1); }
          50% { transform: translateX(-50%) scale(1.05); }
        }
        @keyframes bounce-scroll {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }
        @keyframes scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(5px); opacity: 0.5; }
        }

        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-ping-slow { animation: ping-slow 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-gradient { 
          background-size: 200% 200%;
          animation: gradient 3s ease infinite; 
        }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out; }
        .animate-float-stat { animation: float-stat 3s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 2s ease-in-out infinite; }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        .animate-pulse-border { animation: pulse-border 2s ease-in-out infinite; }
        .animate-slide-in-left { animation: slide-in-left 1s ease-out; }
        .animate-float-card { animation: float-card 4s ease-in-out infinite; }
        .animate-coffee-sway { animation: coffee-sway 5s ease-in-out infinite; }
        .animate-coffee-swirl { 
          background-size: 200% 100%;
          animation: coffee-swirl 4s linear infinite; 
        }
        .animate-steam-rise-1 { animation: steam-rise-1 3s infinite ease-out; }
        .animate-steam-rise-2 { animation: steam-rise-2 4s infinite ease-out; animation-delay: 0.5s; }
        .animate-steam-rise-3 { animation: steam-rise-3 3.5s infinite ease-out; animation-delay: 1s; }
        .animate-float-ingredient-1 { animation: float-ingredient-1 4s ease-in-out infinite; }
        .animate-float-ingredient-2 { animation: float-ingredient-2 5s ease-in-out infinite; animation-delay: 1s; }
        .animate-float-ingredient-3 { animation: float-ingredient-3 3.5s ease-in-out infinite; animation-delay: 2s; }
        .animate-text-glow { animation: text-glow 2s ease-in-out infinite; }
        .animate-fade-in-delay { 
          animation: fade-in-delay 1s ease-out 0.5s both; 
        }
        .animate-price-bounce { animation: price-bounce 2s ease-in-out infinite; }
        .animate-star-pulse { animation: star-pulse 3s ease-in-out infinite; }
        .animate-heart-beat { animation: heart-beat 2s ease-in-out infinite; }
        .animate-stats-slide { animation: stats-slide 1s ease-out 0.8s both; }
        .animate-stat-icon { animation: stat-icon 2s ease-in-out infinite; }
        .animate-count-up { animation: count-up 1s ease-out 1s both; }
        .animate-progress-grow { animation: progress-grow 2s ease-out 1.2s both; }
        .animate-review-float { animation: review-float 4s ease-in-out infinite; }
        .animate-star-twinkle { animation: star-twinkle 2s ease-in-out infinite; }
        .animate-avatar-spin { animation: avatar-spin 3s linear infinite; }
        .animate-text-reveal { animation: text-reveal 1s ease-out 0.3s both; }
        .animate-avatar-bounce { animation: avatar-bounce 2s ease-in-out infinite; }
        .animate-review-float-delayed { animation: review-float-delayed 4s ease-in-out infinite; animation-delay: 1s; }
        .animate-star-twinkle-delayed { animation: star-twinkle-delayed 2s ease-in-out infinite; animation-delay: 0.5s; }
        .animate-avatar-spin-slow { animation: avatar-spin-slow 6s linear infinite; }
        .animate-text-reveal-delayed { animation: text-reveal-delayed 1s ease-out 0.6s both; }
        .animate-avatar-bounce-delayed { animation: avatar-bounce-delayed 2s ease-in-out infinite; animation-delay: 0.5s; }
        .animate-badge-pulse { animation: badge-pulse 2s ease-in-out infinite; }
        .animate-bounce-scroll { animation: bounce-scroll 2s ease-in-out infinite; }
        .animate-scroll-dot { animation: scroll-dot 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Banner;