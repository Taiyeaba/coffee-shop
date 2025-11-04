import React, { useState } from 'react';
import { ShoppingCart, Heart, Star, Plus, Minus } from 'lucide-react';

const Products = () => {
  const [quantities, setQuantities] = useState({});
  const [favorites, setFavorites] = useState({});

  const products = [
    {
      id: 1,
      name: "Ethiopian Yirgacheffe",
      price: 18.99,
      originalPrice: 24.99,
      rating: 4.8,
      reviews: 124,
      description: "Bright and floral with citrus notes",
      image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=500&q=80",
      category: "Single Origin",
      roast: "Light",
      weight: "250g"
    },
    {
      id: 2,
      name: "Colombian Supremo",
      price: 16.99,
      originalPrice: 21.99,
      rating: 4.6,
      reviews: 89,
      description: "Rich and nutty with chocolate undertones",
      image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=500&q=80",
      category: "Single Origin",
      roast: "Medium",
      weight: "250g"
    },
    {
      id: 3,
      name: "Italian Espresso Blend",
      price: 19.99,
      originalPrice: 25.99,
      rating: 4.9,
      reviews: 156,
      description: "Bold and intense with caramel sweetness",
      image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=500&q=80",
      category: "Blend",
      roast: "Dark",
      weight: "500g"
    },
    {
      id: 4,
      name: "Costa Rican Tarrazu",
      price: 22.99,
      originalPrice: 28.99,
      rating: 4.7,
      reviews: 67,
      description: "Clean and bright with honey sweetness",
      image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=500&q=80",
      category: "Single Origin",
      roast: "Medium-Light",
      weight: "250g"
    }
  ];

  const updateQuantity = (productId, change) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + change)
    }));
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    alert(`Added ${quantity} x ${product.name} to cart!`);
  };

  return (
    <div id="products" className="min-h-screen bg-amber-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">
            Our Coffee Products
          </h1>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Premium quality coffee beans roasted to perfection
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                
                {/* Discount Badge */}
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                  SAVE ${(product.originalPrice - product.price).toFixed(2)}
                </div>
                
                {/* Favorite Button */}
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md"
                >
                  <Heart 
                    className={`h-4 w-4 ${
                      favorites[product.id] 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Category */}
                <div className="text-xs text-amber-600 font-semibold mb-1">
                  {product.category}
                </div>

                {/* Name */}
                <h3 className="font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-3">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating) 
                            ? 'fill-amber-400 text-amber-400' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600 ml-1">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Details */}
                <div className="flex justify-between text-xs text-gray-500 mb-3">
                  <span>Roast: {product.roast}</span>
                  <span>{product.weight}</span>
                </div>

                {/* Price and Quantity */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-amber-700">
                      ${product.price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-2 border border-gray-300 rounded">
                    <button 
                      onClick={() => updateQuantity(product.id, -1)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm">
                      {quantities[product.id] || 1}
                    </span>
                    <button 
                      onClick={() => updateQuantity(product.id, 1)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded font-semibold flex items-center justify-center space-x-2 transition-colors duration-200"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-amber-600">🚚</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Free Shipping</h3>
            <p className="text-sm text-gray-600">On orders over $50</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-amber-600">☕</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Fresh Roasted</h3>
            <p className="text-sm text-gray-600">Roasted daily</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-amber-600">💯</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Quality Guarantee</h3>
            <p className="text-sm text-gray-600">30-day return</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Products;