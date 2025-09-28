import React, { useState, useEffect, useCallback } from 'react';
import { MdShoppingCart, MdClose, MdRemove, MdAdd, MdDelete } from 'react-icons/md';

const ShoppingCart = ({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [animatingItems, setAnimatingItems] = useState(new Set());

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Memoized callback to prevent unnecessary re-renders
  const handleQuantityChange = useCallback((itemId, newQuantity) => {
    if (newQuantity === 0) {
      handleRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  }, [onUpdateQuantity]);

  const handleRemoveItem = useCallback((itemId) => {
    setAnimatingItems(prev => new Set([...prev, itemId]));
    setTimeout(() => {
      onRemoveItem(itemId);
      setAnimatingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }, 300);
  }, [onRemoveItem]);

  const toggleCart = () => {
    setIsOpen(!isOpen);
  };

  // Effect to handle cart opening when items are added
  useEffect(() => {
    if (cartItems.length > 0 && !isOpen) {
      const timer = setTimeout(() => setIsOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, [cartItems.length, isOpen]);

  return (
    <>
      <div className={`cart-widget ${isOpen ? 'open' : ''}`}>
        <div className="cart-header-label">
          <div className="react-label cart-label">📍 useReducer + useCallback</div>
        </div>
        <button 
          onClick={toggleCart} 
          className="cart-toggle"
          aria-label={`Shopping cart with ${totalItems} items`}
        >
          <MdShoppingCart /> 
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </button>

        {isOpen && (
          <div className="cart-dropdown">
            <div className="cart-header">
              <h3>Shopping Cart</h3>
              <button onClick={toggleCart} className="close-cart"><MdClose /></button>
            </div>

            <div className="cart-content">
              {cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                <React.Fragment>
                  <div className="cart-items">
                    {cartItems.map(item => (
                      <div 
                        key={item.id} 
                        className={`cart-item ${animatingItems.has(item.id) ? 'removing' : ''}`}
                      >
                        <div className="item-info">
                          <h4>{item.name}</h4>
                          <p>${item.price}</p>
                        </div>
                        
                        <div className="item-controls">
                          <div className="quantity-controls">
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="qty-btn"
                              disabled={item.quantity <= 1}
                            >
                              <MdRemove />
                            </button>
                            <span className="quantity">{item.quantity}</span>
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="qty-btn"
                            >
                              <MdAdd />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleRemoveItem(item.id)}
                            className="remove-btn"
                            aria-label="Remove item"
                          >
                            <MdDelete />
                          </button>
                        </div>
                        
                        <div className="item-total">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-footer">
                    <div className="cart-total">
                      <strong>Total: ${totalPrice.toFixed(2)}</strong>
                    </div>
                    
                    <div className="cart-actions">
                      <button 
                        onClick={onClearCart} 
                        className="clear-cart-btn"
                        disabled={cartItems.length === 0}
                      >
                        Clear Cart
                      </button>
                      <button className="checkout-btn">
                        Checkout
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ShoppingCart;