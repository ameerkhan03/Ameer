import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src="https://www.hassanabul.com/img/design/logo-hassanabul.png" alt="HassanAbul Logo" />
        </div>
        <div className="footer-links">
          <a href="#all-products">All Products</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-social">
          <a href="#facebook"><i className="fab fa-facebook-f"></i></a>
          <a href="#twitter"><i className="fab fa-twitter"></i></a>
          <a href="#instagram"><i className="fab fa-instagram"></i></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Designed with passion | © 2025 HassanAbul.</p>
      </div>
    </footer>
  );
};

export default Footer;
