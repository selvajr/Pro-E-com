import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onLoginClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h2>E-Shop</h2>
        </div>
        <div className="navbar-search">
          <input type="text" placeholder="Search products..." />
          <button className="search-btn">🔍</button>
        </div>
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <button className="navbar-item">Home</button>
          <button className="navbar-item">Products</button>
          <button className="navbar-item">Cart 🛒</button>
          <button className="navbar-item login-btn" onClick={onLoginClick}>
            👤 Login/Signup
          </button>
        </div>
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;