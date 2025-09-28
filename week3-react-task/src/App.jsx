import React, { useState, useEffect, useReducer, useCallback, useMemo } from 'react';
import { MdFavorite } from 'react-icons/md';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Counter from './components/Counter';
import Timer from './components/Timer';
import ShoppingCart from './components/ShoppingCart';
import Analytics from './components/Analytics';
import './App.css';

// Reducer for complex cart state management
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.find(item => item.id === action.payload.product.id);
      if (existingItem) {
        return state.map(item =>
          item.id === action.payload.product.id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      }
      return [...state, { ...action.payload.product, quantity: action.payload.quantity }];
    
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    
    case 'REMOVE_ITEM':
      return state.filter(item => item.id !== action.payload.id);
    
    case 'CLEAR_CART':
      return [];
    
    default:
      return state;
  }
};

// Main App Component demonstrating advanced React patterns
function App() {
  // Complex state management with useState
  const [products] = useState([
    {
      id: 1,
      name: 'Wireless Headphones Pro',
      price: 299.99,
      category: 'Electronics',
      description: 'Premium wireless headphones with active noise cancellation',
      features: ['Active Noise Cancellation', '30-hour battery', 'Quick charge', 'Premium materials'],
      rating: 5,
      reviews: 1247
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      price: 399.99,
      category: 'Electronics',
      description: 'Advanced fitness tracking with health monitoring',
      features: ['Heart rate monitor', 'GPS tracking', 'Sleep analysis', 'Water resistant'],
      rating: 4,
      reviews: 892
    },
    {
      id: 3,
      name: 'Ergonomic Laptop Stand',
      price: 89.99,
      category: 'Accessories',
      description: 'Adjustable laptop stand for better ergonomics',
      features: ['Height adjustable', 'Aluminum construction', 'Cable management', 'Portable design'],
      rating: 4,
      reviews: 456
    },
    {
      id: 4,
      name: 'Mechanical Gaming Keyboard',
      price: 159.99,
      category: 'Electronics',
      description: 'RGB mechanical keyboard for gaming enthusiasts',
      features: ['Cherry MX switches', 'RGB backlighting', 'Programmable keys', 'USB-C connection'],
      rating: 5,
      reviews: 723
    },
    {
      id: 5,
      name: 'Wireless Mouse Pad',
      price: 49.99,
      category: 'Accessories',
      description: 'Wireless charging mouse pad with LED lighting',
      features: ['Wireless charging', 'LED lighting', 'Large surface', 'Non-slip base'],
      rating: 4,
      reviews: 234
    },
    {
      id: 6,
      name: 'Portable Monitor',
      price: 249.99,
      category: 'Electronics',
      description: 'Ultra-portable 15.6" monitor for productivity',
      features: ['USB-C connectivity', 'Full HD display', 'Ultra-thin design', 'Built-in speakers'],
      rating: 4,
      reviews: 567
    }
  ]);

  // Advanced state management with useReducer
  const [cartItems, dispatchCart] = useReducer(cartReducer, []);
  
  // Multiple useState hooks for different aspects
  const [favorites, setFavorites] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Memoized callbacks to prevent unnecessary re-renders
  const handleAddToCart = useCallback((product, quantity) => {
    dispatchCart({
      type: 'ADD_ITEM',
      payload: { product, quantity }
    });
    
    // Add notification
    const notification = {
      id: Date.now(),
      message: `Added ${product.name} to cart`,
      type: 'success'
    };
    
    setNotifications(prev => [...prev, notification]);
    
    // Auto-remove notification
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 3000);
  }, []);

  const handleUpdateCartQuantity = useCallback((id, quantity) => {
    dispatchCart({
      type: 'UPDATE_QUANTITY',
      payload: { id, quantity }
    });
  }, []);

  const handleRemoveFromCart = useCallback((id) => {
    dispatchCart({
      type: 'REMOVE_ITEM',
      payload: { id }
    });
  }, []);

  const handleClearCart = useCallback(() => {
    dispatchCart({ type: 'CLEAR_CART' });
    setNotifications(prev => [...prev, {
      id: Date.now(),
      message: 'Cart cleared',
      type: 'info'
    }]);
  }, []);

  const handleToggleFavorite = useCallback((productId) => {
    setFavorites(prev => {
      const isFavorite = prev.includes(productId);
      const newFavorites = isFavorite 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      
      // Add notification
      const product = products.find(p => p.id === productId);
      setNotifications(prevNotifications => [...prevNotifications, {
        id: Date.now(),
        message: `${isFavorite ? 'Removed from' : 'Added to'} favorites: ${product?.name}`,
        type: 'info'
      }]);
      
      return newFavorites;
    });
  }, [products]);

  const handleThemeToggle = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  // Effect for theme management
  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
  }, [isDarkMode]);

  // Effect for localStorage persistence
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Memoized computed values for performance
  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartItems]);

  const favoriteProducts = useMemo(() => {
    return products.filter(product => favorites.includes(product.id));
  }, [products, favorites]);

  return (
    <div className={`App ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Notifications */}
      <div className="notifications">
        {notifications.map(notification => (
          <div 
            key={notification.id} 
            className={`notification ${notification.type}`}
          >
            {notification.message}
          </div>
        ))}
      </div>

      <header className="app-header">
        <Header 
          onThemeToggle={handleThemeToggle}
          isDarkMode={isDarkMode}
        />
      </header>
      
      <main className="app-main">
        <div className="dashboard">
          {/* Left sidebar with widgets */}
          <aside className="sidebar">
            <div className="widgets-column">
              <Counter />
              <Timer />
              <Analytics 
                cartItems={cartItems}
                favorites={favorites}
              />
              
              {/* Favorites section */}
              {favoriteProducts.length > 0 && (
                <div className="favorites-section">
                  <h3><MdFavorite /> Favorites ({favoriteProducts.length})</h3>
                  <div className="favorites-list">
                    {favoriteProducts.map(product => (
                      <div key={product.id} className="favorite-item">
                        <span className="fav-name">{product.name}</span>
                        <span className="fav-price">${product.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Summary stats */}
              <div className="summary-widget">
                <h3>Summary</h3>
                <div className="summary-items">
                  <div className="summary-item">
                    <span>Products:</span> <strong>{products.length}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Cart Total:</span> <strong>${cartTotal.toFixed(2)}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Favorites:</span> <strong>{favorites.length}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Theme:</span> <strong>{isDarkMode ? 'Dark' : 'Light'}</strong>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content area */}
          <main className="main-content">
            <ProductList 
              products={products}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />
          </main>

          {/* Shopping cart widget */}
          <ShoppingCart
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onClearCart={handleClearCart}
          />
        </div>
      </main>
    </div>
  );
}

export default App;