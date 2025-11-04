import React, { useState } from 'react';
import { Star, Clock, Coffee, Plus, Minus, Zap } from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quantities, setQuantities] = useState({});

  const menuCategories = [
    { id: 'all', name: 'All Items' },
    { id: 'espresso', name: 'Espresso' },
    { id: 'brewed', name: 'Brewed Coffee' },
    { id: 'cold', name: 'Cold Brew' },
    { id: 'tea', name: 'Tea & More' },
    { id: 'pastry', name: 'Pastries' },
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Classic Espresso',
      category: 'espresso',
      price: 3.99,
      image: '☕',
      description: 'Rich and bold espresso shot from premium Arabica beans',
      rating: 4.8,
      popular: true,
      ingredients: ['Arabica Beans', 'Hot Water'],
      brewTime: '2 min'
    },
    {
      id: 2,
      name: 'Cappuccino',
      category: 'espresso',
      price: 4.99,
      image: '☕',
      description: 'Perfect blend of espresso with steamed milk foam',
      rating: 4.9,
      popular: true,
      ingredients: ['Espresso', 'Steamed Milk', 'Milk Foam'],
      brewTime: '3 min'
    },
    {
      id: 3,
      name: 'Latte Art',
      category: 'espresso',
      price: 5.49,
      image: '☕',
      description: 'Smooth latte with beautiful handcrafted art',
      rating: 4.7,
      popular: false,
      ingredients: ['Espresso', 'Steamed Milk', 'Latte Art'],
      brewTime: '4 min'
    },
    {
      id: 4,
      name: 'Americano',
      category: 'brewed',
      price: 3.49,
      image: '☕',
      description: 'Classic Americano with rich espresso and hot water',
      rating: 4.5,
      popular: false,
      ingredients: ['Espresso', 'Hot Water'],
      brewTime: '2 min'
    },
    {
      id: 5,
      name: 'Cold Brew',
      category: 'cold',
      price: 4.79,
      image: '🧊',
      description: 'Smooth cold brewed for 24 hours for perfect taste',
      rating: 4.8,
      popular: true,
      ingredients: ['Cold Brew Beans', 'Ice', 'Water'],
      brewTime: '24 hours'
    },
    {
      id: 6,
      name: 'Iced Latte',
      category: 'cold',
      price: 5.29,
      image: '🧊',
      description: 'Chilled latte with ice and premium espresso',
      rating: 4.6,
      popular: false,
      ingredients: ['Espresso', 'Cold Milk', 'Ice'],
      brewTime: '3 min'
    },
    {
      id: 7,
      name: 'Green Tea',
      category: 'tea',
      price: 3.29,
      image: '🍵',
      description: 'Refreshing green tea with natural antioxidants',
      rating: 4.4,
      popular: false,
      ingredients: ['Green Tea Leaves', 'Hot Water'],
      brewTime: '2 min'
    },
    {
      id: 8,
      name: 'Chocolate Croissant',
      category: 'pastry',
      price: 3.99,
      image: '🥐',
      description: 'Flaky croissant with rich Belgian chocolate',
      rating: 4.9,
      popular: true,
      ingredients: ['Butter Croissant', 'Chocolate'],
      prepTime: 'Fresh'
    },
    {
      id: 9,
      name: 'Blueberry Muffin',
      category: 'pastry',
      price: 2.99,
      image: '🧁',
      description: 'Fresh baked blueberry muffin with organic berries',
      rating: 4.7,
      popular: false,
      ingredients: ['Flour', 'Blueberries', 'Sugar'],
      prepTime: 'Fresh'
    }
  ];


  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const updateQuantity = (itemId, change) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const addToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    alert(`Added ${quantity} ${item.name}(s) to cart!`);
    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
  };

  return (
    <div id="menu" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          
          <h1 className="text-5xl lg:text-6xl font-bold text-amber-900 mb-6">
            Our Menu
          </h1>
          
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 border-2 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#D4A574] to-[#E8B98A] border-[#F4C27F] text-[#3E1F00] shadow-lg transform scale-105'
                  : 'bg-white border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-200 overflow-hidden group"
            >
              
              {/* Popular Badge */}
              {item.popular && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-[#D4A574] to-[#E8B98A] text-[#3E1F00] px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 z-10">
                  <Zap className="h-3 w-3" />
                  <span>Popular</span>
                </div>
              )}

              {/* Item Header */}
              <div className="p-6 border-b border-amber-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {item.image}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                          <span className="text-sm text-amber-600 font-medium">
                            {item.rating}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 text-amber-500">
                          <Clock className="h-3 w-3" />
                          <span className="text-xs">
                            {item.brewTime || item.prepTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-lg">
                    ${item.price}
                  </span>
                </div>
                
                <p className="text-amber-700 leading-relaxed text-sm mb-4">
                  {item.description}
                </p>
                
                {/* Ingredients */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full border border-amber-200"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-2 bg-amber-50 rounded-lg p-2 border border-amber-200">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 flex items-center justify-center bg-white rounded hover:bg-amber-100 transition-colors border border-amber-200"
                    >
                      <Minus className="h-3 w-3 text-amber-600" />
                    </button>
                    <span className="text-lg font-semibold text-amber-900 min-w-6 text-center">
                      {quantities[item.id] || 0}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 flex items-center justify-center bg-white rounded hover:bg-amber-100 transition-colors border border-amber-200"
                    >
                      <Plus className="h-3 w-3 text-amber-600" />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => addToCart(item)}
                    disabled={!quantities[item.id]}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      quantities[item.id]
                        ? 'bg-gradient-to-r from-[#D4A574] to-[#E8B98A] hover:from-[#E8B98A] hover:to-[#F4C27F] text-[#3E1F00] shadow-lg transform hover:scale-105'
                        : 'bg-amber-200 text-amber-500 cursor-not-allowed border border-amber-300'
                    }`}
                  >
                    <Coffee className="h-4 w-4" />
                    <span className="text-sm">Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Offer Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#D4A574] to-[#E8B98A] rounded-2xl p-8 text-[#3E1F00] text-center shadow-xl border border-[#F4C27F]">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Morning Special! ☀️</h2>
            <p className="text-[#5C3317] text-lg mb-6 font-medium">
              Get 25% off all coffee drinks from 6AM to 10AM. 
              Start your day with perfect savings!
            </p>
            <div className="flex items-center justify-center space-x-2 text-[#5C3317]">
              <Clock className="h-5 w-5" />
              <span className="font-semibold">6:00 AM - 10:00 AM Daily</span>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="mt-12 text-center">
          <p className="text-amber-700 text-lg">
            🚚 <span className="font-semibold text-amber-800">Free delivery</span> on orders over $25 • 
            ⏰ <span className="font-semibold text-amber-800">Ready in 10-15 minutes</span> • 
            🌱 <span className="font-semibold text-amber-800">Fresh ingredients daily</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;