import { useRef, useState, useEffect } from 'react';
import { testimonials } from '../data/products';
import './Testimonials.css';

function TestimonialCard({ testimonial, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`testimonial-card glass-card ${isVisible ? 'testimonial-card--visible' : ''}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="testimonial-card__stars">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
      </div>

      <p className="testimonial-card__text">"{testimonial.text}"</p>

      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar">{testimonial.avatar}</div>
        <div>
          <div className="testimonial-card__name">{testimonial.name}</div>
          <div className="testimonial-card__role">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials section" id="reviews">
      <div className="container">
        <div className="testimonials__header">
          <span className="section-label">Reviews</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from server owners and developers who trust Matrix Studios.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
