import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user info from localStorage
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('userData') || 'null');

    if (token) {
      setUser(userData);
      fetchCartItems(userData.id);
    } else {
      alert('Please log in to view your cart.');
      navigate('/login');
    }
  }, [navigate]);

  const fetchCartItems = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/cart/${userId}`);
      setCartItems(response.data.products || []);
    } catch (error) {
      console.error('Error fetching cart:', error);
      if (error.response?.status === 404) {
        setCartItems([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put('http://localhost:3000/api/cart/update', {
        userId: user.id,
        productId,
        quantity: newQuantity,
      });

      // Update local state
      setCartItems(prevItems =>
        prevItems.map(item =>
          item?.productId?._id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );

      window.dispatchEvent(new Event('cartUpdate'));
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Failed to update quantity');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await axios.delete('http://localhost:3000/api/cart/remove', {
        data: {
          userId: user.id,
          productId,
        },
      });

      setCartItems(prevItems =>
        prevItems.filter(item => item?.productId?._id !== productId)
      );

      window.dispatchEvent(new Event('cartUpdate'));
    } catch (error) {
      console.error('Error removing item:', error);
      alert('Failed to remove item from cart');
    }
  };

  const clearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;

    try {
      await axios.delete('http://localhost:3000/api/cart/clear', {
        data: { userId: user.id },
      });
      setCartItems([]);
      window.dispatchEvent(new Event('cartUpdate'));
    } catch (error) {
      console.error('Error clearing cart:', error);
      alert('Failed to clear cart');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item?.productId?.price || 0;
      const qty = item?.quantity || 0;
      return total + price * qty;
    }, 0);
  };

  if (loading) {
    return <div className="cart-loading">Loading cart...</div>;
  }

  // console.log(cartItems);
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        {cartItems.length > 0 && (
          <button className="btn btn-danger" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={item?.productId?._id || index} className="cart-item">
                <div className="item-image">
                  {item?.productId?.src || item?.productId?.image ? (
                    <img
                      src={item?.productId?.src || item?.productId?.image}
                      alt={item?.productId?.heading || item?.productId?.name || 'Product'}
                    />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                <div className="item-details">
                  <h3>{item?.productId?.heading || item?.productId?.name}</h3>
                  <p className="item-category">{item?.productId?.category}</p>
                  <p className="item-price">₹{item?.productId?.price}</p>
                </div>
                <div className="item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() =>
                      updateQuantity(item?.productId?._id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() =>
                      updateQuantity(item?.productId?._id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
                <div className="item-total">
                  <p>₹{(item?.productId?.price || 0) * item.quantity}</p>
                </div>
                <div className="item-actions">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item?.productId?._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Subtotal:</span>
              <span>₹{calculateTotal()}</span>
            </div>
            <div className="summary-item">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-item total">
              <span>Total:</span>
              <span>₹{calculateTotal()}</span>
            </div>
            <button
              onClick={() =>
                navigate("/Checkout", {
                  state: {
                    user,
                    cartItems,
                    total: calculateTotal(),
                  },
                })
              }
              className="btn btn-success btn-lg w-100"
            >
              Proceed to Checkout
            </button>

            <button
              className="btn btn-outline-primary w-100 mt-2"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
