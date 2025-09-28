import React, { useState, memo } from 'react';
import { MdFavorite, MdFavoriteBorder, MdPhoneIphone, MdStar } from 'react-icons/md';

// Memoized functional component for performance optimization
const ProductCard = memo(({ product, onAddToCart, onToggleFavorite, isFavorite }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showAnimation, setShowAnimation] = useState(false);

  const handleViewDetails = (e) => {
    e.preventDefault();
    setIsExpanded(!isExpanded);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product, quantity);
    setShowAnimation(true);
    setTimeout(() => setShowAnimation(false), 600);
  };

  const handleQuantityChange = (e) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <div className={`product-card ${isExpanded ? 'expanded' : ''} ${showAnimation ? 'adding-to-cart' : ''}`}>
      <div className="product-header">
        <h3>{product.name}</h3>
        <button 
          onClick={handleFavoriteToggle}
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          aria-label="Toggle favorite"
        >
          {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
        </button>
      </div>
      
      <div className="product-image">
        <div className="image-placeholder"><MdPhoneIphone /></div>
        <div className="product-badge">{product.category}</div>
      </div>
      
      <div className="product-info">
        <p className="price">${product.price}</p>
        <p className="description">{product.description}</p>
        
        {isExpanded && (
          <React.Fragment>
            <div className="product-details">
              <p><strong>Features:</strong></p>
              <ul>
                {product.features?.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <p><strong>Rating:</strong> {Array(product.rating).fill().map((_, i) => <MdStar key={i} className="star" />)} ({product.reviews} reviews)</p>
            </div>
            
            <div className="purchase-controls">
              <div className="quantity-control">
                <label htmlFor={`qty-${product.id}`}>Qty:</label>
                <select 
                  id={`qty-${product.id}`}
                  value={quantity} 
                  onChange={handleQuantityChange}
                  className="quantity-select"
                >
                  {[...Array(10)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
              </div>
              
              <button 
                onClick={handleAddToCart} 
                className="add-to-cart-btn"
                disabled={showAnimation}
              >
                {showAnimation ? 'Adding...' : `Add to Cart ($${(product.price * quantity).toFixed(2)})`}
              </button>
            </div>
          </React.Fragment>
        )}
      </div>
      
      <button 
        onClick={handleViewDetails} 
        className="details-btn"
      >
        {isExpanded ? 'Hide Details' : 'View Details'}
      </button>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;