import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Nav() {
  const [user, setUser] = useState(null);
  const [cartItemCount, setCartItemCount] = useState(0);
  const navigate = useNavigate();

  // Function to check and set user state
  const checkUserAuth = useCallback(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      setUser(userData);
      if (userData._id) {
        fetchCartCount(userData._id);
      }
    } else {
      setUser(null);
      setCartItemCount(0);
    }
  }, []);

  // Function to fetch cart item count
  const fetchCartCount = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/cart/${userId}`);
      const itemCount = response.data.products?.reduce((total, item) => total + item.quantity, 0) || 0;
      setCartItemCount(itemCount);
    } catch (error) {
      console.error('Error fetching cart count:', error);
      setCartItemCount(0);
    }
  };

  useEffect(() => {
    // Check user auth on mount
    checkUserAuth();

    // Listener function
    const handleStorageChange = () => checkUserAuth();
    const handleCartUpdate = () => {
      if (user?._id) fetchCartCount(user._id);
    };

    // Listen for storage events & custom events
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userAuthChange', handleStorageChange);
    window.addEventListener('cartUpdate', handleCartUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userAuthChange', handleStorageChange);
      window.removeEventListener('cartUpdate', handleCartUpdate);
    };
  }, [checkUserAuth, user?._id]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setUser(null);
    setCartItemCount(0);
    window.dispatchEvent(new Event('userAuthChange')); // Notify other components
    navigate('/');
  };

  const handleCartAccess = () => {
    if (!user) {
      alert('Please log in to access your cart.');
      navigate('/login');
    } else {
      navigate('/cart');
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/"><h1 className='logo'>Myntra</h1></Link>
        <ul className="nav-menu">
          <Link to="/"><li>HOME</li></Link>
          <Link to="/men"><li>MEN</li></Link>
          <Link to="/women"><li>WOMEN</li></Link>
          <Link to="/kids"><li>KIDS</li></Link>
          <Link to='/footwear'> <li>FOOTWEAR</li></Link>
          <Link to='/beauty'><li>BEAUTY</li></Link>
        </ul>
      </div>

      <div className="nav-center">
        <input type="text" className="search-bar" placeholder="Search for products, brands and more" />
      </div>

      <div className="nav-right">
        <button
          className="btn btn-success position-relative"
          onClick={handleCartAccess}
        >
          <i className="fas fa-shopping-bag" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartItemCount}
            </span>
          )}
        </button>

        {user && (
          <nav className="btn btn-success">
            <Link to={user.role === 'admin' ? "/adddelete" : "/dashboard"}>
              Dashboard
            </Link>
          </nav>
        )}

        <div className="d-flex align-items-center">
          {user ? (
            <>
              <span className="me-2">Welcome, {user.name}</span>
              <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="me-2 text-decoration-none">Login</Link>
              <Link to="/signup" className="text-decoration-none">SignUp</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Nav;
