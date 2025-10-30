import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about">
      <div className="about-content">
        <div className="about-media">
          {/* Placeholder for video/animation */}
          <div className="media-placeholder"></div>
        </div>
        <div className="about-text">
          <h2>Where Heritage Meets Innovation.</h2>
          <p>
            We honor the timeless art of carpet weaving while embracing cutting-edge technology to create pieces that are both classic and contemporary.
          </p>
          <div className="icons">
            <div className="icon">
              <div className="icon-placeholder"></div>
              <span>Quality</span>
            </div>
            <div className="icon">
              <div className="icon-placeholder"></div>
              <span>Material</span>
            </div>
            <div className="icon">
              <div className="icon-placeholder"></div>
              <span>Sustainability</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
