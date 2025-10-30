import React from 'react';
import './AllCategories.css';

const AllCategories = () => {
  const categories = ['Persian', 'Modern', 'Minimalist', 'Custom', 'Handwoven'];

  return (
    <section className="all-categories">
      <h2>All Categories</h2>
      <div className="filter-container">
        <select name="filter" id="filter">
          <option value="price">By Price</option>
          <option value="material">By Material</option>
          <option value="color">By Color</option>
          <option value="size">By Size</option>
        </select>
      </div>
      <div className="category-grid">
        {categories.map(category => (
          <div key={category} className="category-tile">
            <div className="category-icon">{/* Placeholder for icon/photo */}</div>
            <h3>{category}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllCategories;
