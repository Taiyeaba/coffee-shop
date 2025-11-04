import React, { useState } from 'react';
import { Star, Clock, Coffee, Plus, Minus, Zap, Quote } from 'lucide-react';

const Reviews = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const reviews = [
   {
  id: 1,
  name: "Sarah Johnson",
  rating: 5,
  date: "2 days ago",
  comment: "The best coffee I've ever had! The Ethiopian Yirgacheffe is absolutely amazing. Smooth with perfect citrus notes.",
  avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  purchase: "Ethiopian Yirgacheffe",
  category: "coffee"
},
    {
      id: 2,
      name: "Mike Chen",
      rating: 4,
      date: "1 week ago",
      comment: "Great quality beans and fast shipping. The Colombian Supremo has become my morning favorite. Will order again!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      purchase: "Colombian Supremo",
      category: "coffee"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      rating: 5,
      date: "3 weeks ago",
      comment: "Absolutely fantastic! The Italian Espresso Blend makes the perfect shot every time. My espresso machine has never been happier.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      purchase: "Italian Espresso Blend",
      category: "coffee"
    },
    {
      id: 4,
      name: "David Kim",
      rating: 5,
      date: "1 month ago",
      comment: "Fresh roasted and delivered quickly. The aroma when opening the bag is incredible. Coffee Haven never disappoints!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      purchase: "Costa Rican Tarrazu",
      category: "coffee"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      rating: 4,
      date: "2 months ago",
      comment: "The chocolate croissant is to die for! Perfectly flaky and the chocolate is so rich. Perfect with my morning latte.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      purchase: "Chocolate Croissant",
      category: "pastry"
    },
    {
      id: 6,
      name: "Alex Parker",
      rating: 5,
      date: "2 months ago",
      comment: "I'm a coffee connoisseur and I must say, Coffee Haven exceeds expectations. The beans are always fresh and perfectly roasted.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      purchase: "Sumatran Mandheling",
      category: "coffee"
    },
    {
      id: 7,
      name: "Maria Garcia",
      rating: 5,
      date: "3 months ago",
      comment: "The blueberry muffins are always fresh and delicious. My kids love them for breakfast!",
      avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&h=100&fit=crop&crop=face",
      purchase: "Blueberry Muffin",
      category: "pastry"
    },
    {
      id: 8,
      name: "James Wilson",
      rating: 4,
      date: "3 months ago",
      comment: "Great cold brew! Smooth and refreshing. Perfect for hot summer days.",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face",
      purchase: "Cold Brew",
      category: "coffee"
    }
  ];

  const stats = {
    averageRating: 4.8,
    totalReviews: 1247,
    ratingBreakdown: [
      { stars: 5, count: 898, percentage: 72 },
      { stars: 4, count: 274, percentage: 22 },
      { stars: 3, count: 62, percentage: 5 },
      { stars: 2, count: 8, percentage: 1 },
      { stars: 1, count: 5, percentage: 0 }
    ]
  };

  const filterCategories = [
    { id: 'all', name: 'All Reviews', count: reviews.length },
    { id: 'coffee', name: 'Coffee', count: reviews.filter(r => r.category === 'coffee').length },
    { id: 'pastry', name: 'Pastries', count: reviews.filter(r => r.category === 'pastry').length },
    { id: '5-stars', name: '5 Stars', count: reviews.filter(r => r.rating === 5).length }
  ];

  const filteredReviews = activeFilter === 'all' 
    ? reviews 
    : activeFilter === '5-stars'
    ? reviews.filter(r => r.rating === 5)
    : reviews.filter(r => r.category === activeFilter);

  return (
    <div id="reviews" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold text-amber-900 mb-6">
            Customer Reviews
          </h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Discover why coffee lovers everywhere are raving about our brews and pastries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Rating Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-200 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-amber-700 mb-2">
                  {stats.averageRating}
                </div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${
                        i < Math.floor(stats.averageRating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-amber-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-amber-600">
                  Based on {stats.totalReviews} reviews
                </p>
              </div>

              {/* Rating Breakdown */}
              <div className="space-y-3">
                {stats.ratingBreakdown.map((item) => (
                  <div key={item.stars} className="flex items-center space-x-2">
                    <div className="flex items-center w-16">
                      <span className="text-sm text-amber-600 w-4">{item.stars}</span>
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    </div>
                    <div className="flex-1 bg-amber-100 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-[#D4A574] to-[#E8B98A] h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-amber-600 w-8">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>

              {/* Filter Categories */}
              <div className="mt-6 pt-6 border-t border-amber-200">
                <h3 className="font-semibold text-amber-900 mb-3">Filter Reviews</h3>
                <div className="space-y-2">
                  {filterCategories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setActiveFilter(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                        activeFilter === category.id
                          ? 'bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] shadow-md transform scale-105'
                          : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{category.name}</span>
                        <span className="bg-white/50 px-2 py-1 rounded-full text-xs font-bold">
                          {category.count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredReviews.map((review, index) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-200 group animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Review Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-amber-200 group-hover:border-[#E8B98A] transition-colors duration-300"
                      />
                      <div>
                        <h3 className="font-bold text-amber-900 group-hover:text-[#3E1F00] transition-colors duration-300">
                          {review.name}
                        </h3>
                        <p className="text-sm text-amber-500">{review.date}</p>
                      </div>
                    </div>
                    <Quote className="h-6 w-6 text-amber-300 group-hover:text-[#E8B98A] transition-colors duration-300" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-amber-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Purchase Info */}
                  <p className="text-sm bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] px-3 py-1 rounded-full inline-block font-semibold mb-3">
                    {review.purchase}
                  </p>

                  {/* Comment */}
                  <p className="text-amber-700 leading-relaxed group-hover:text-amber-800 transition-colors duration-300">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-8">
              <button className="bg-gradient-to-r from-[#D4A574] to-[#E8B98A] hover:from-[#E8B98A] hover:to-[#F4C27F] text-[#3E1F00] px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-[#F4C27F]">
                Load More Reviews
              </button>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-[#D4A574] to-[#E8B98A] rounded-2xl p-8 text-[#3E1F00] text-center shadow-xl border border-[#F4C27F] transform hover:scale-105 transition-transform duration-300">
          <h2 className="text-3xl font-bold mb-4">Share Your Experience! ☕</h2>
          <p className="text-[#5C3317] text-lg mb-6 font-medium">
            Tried our coffee or pastries? Help other coffee lovers discover their perfect brew
          </p>
          <button className="bg-white text-[#3E1F00] hover:bg-amber-50 px-8 py-3 rounded-xl font-bold shadow-lg transition-all duration-300 border border-[#F4C27F] hover:scale-105">
            Write a Review
          </button>
        </div>

      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Reviews;