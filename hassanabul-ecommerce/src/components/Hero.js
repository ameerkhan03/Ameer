import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Luxury Reimagined. Discover Carpets Beyond Time.</h1>
        <p>Handcrafted masterpieces blending tradition with technology.</p>
        <div className="cta-buttons">
          <a href="#shop-now" className="cta-primary">Shop Now</a>
          <a href="#custom-designs" className="cta-secondary">Explore Custom Designs</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
