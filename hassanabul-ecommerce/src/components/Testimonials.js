import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: 'The most stunning carpet I have ever owned. The quality is unmatched.',
      author: 'John Doe',
      image: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: 2,
      quote: 'A true work of art. It transformed my living room.',
      author: 'Jane Smith',
      image: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: 3,
      quote: 'Exceptional service and a product that exceeded all expectations.',
      author: 'Sam Wilson',
      image: 'https://i.pravatar.cc/150?img=3',
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <div className="testimonial-grid">
        {testimonials.map(testimonial => (
          <div key={testimonial.id} className="testimonial-card">
            <img src={testimonial.image} alt={testimonial.author} className="client-photo" />
            <p className="quote">"{testimonial.quote}"</p>
            <p className="author">- {testimonial.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
