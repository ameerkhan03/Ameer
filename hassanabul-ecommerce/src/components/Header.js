import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isSticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isSticky ? 'sticky' : ''}`}>
      <div className="logo">
        <img src="https://www.hassanabul.com/img/design/logo-hassanabul.png" alt="HassanAbul Logo" />
      </div>
      <nav className="navigation">
        <a href="#all-products">All Products</a>
        <a href="#new-arrivals">New Arrivals</a>
        <a href="#best-selling">Best Selling</a>
        <a href="#best-deals">Best Deals</a>
        <a href="#all-categories">All Categories</a>
      </nav>
      <div className="search-bar">
        <input type="text" placeholder="Search luxury carpets, styles, or collections..." />
      </div>
      <div className="user-actions">
        <a href="#cart">
          <i className="fas fa-shopping-cart"></i>
        </a>
        <a href="#login">
          <i className="fas fa-user"></i>
        </a>
      </div>
    </header>
  );
};

export default Header;
