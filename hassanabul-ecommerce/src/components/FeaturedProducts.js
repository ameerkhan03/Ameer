import React from 'react';
import ProductCard from './ProductCard';
import './FeaturedProducts.css';

const FeaturedProducts = () => {
  // Placeholder data
  const newArrivals = [
    { id: 1, title: 'Nebula Weave', description: 'A cosmic-inspired design.', price: '$1,200' },
    { id: 2, title: 'Geometrix', description: 'Modern lines for a sharp look.', price: '$950' },
    { id: 3, title: 'Aura Silk', description: 'Soft, shimmering, and luxurious.', price: '$2,500' },
  ];

  const bestSelling = [
    { id: 4, title: 'Oasis', description: 'A timeless classic.', price: '$1,500' },
    { id: 5, title: 'Metropolis', description: 'Urban elegance.', price: '$1,800' },
    { id: 6, title: 'Mirage', description: 'Subtle and sophisticated.', price: '$1,350' },
  ];

  const bestDeals = [
    { id: 7, title: 'Heritage', description: 'Traditional craftsmanship.', price: '$1,100' },
    { id: 8, title: 'Solstice', description: 'Bright and vibrant.', price: '$850' },
    { id: 9, title: 'Eclipse', description: 'Dark and mysterious.', price: '$1,600' },
  ];

  return (
    <section className="featured-products">
      <div className="section new-arrivals">
        <h2>New Arrivals</h2>
        <div className="product-grid">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="section best-selling">
        <h2>Best Selling</h2>
        <div className="product-grid">
          {bestSelling.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="section best-deals">
        <h2>Best Deals</h2>
        <div className="product-grid">
          {bestDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
