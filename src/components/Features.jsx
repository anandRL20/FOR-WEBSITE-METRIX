import { useRef, useState, useEffect } from 'react';
import { features } from '../data/products';
import { Icon } from './Icons';
import './Features.css';

function FeatureCard({ feature, index }) {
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
      className={`feature-card ${isVisible ? 'feature-card--visible' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="feature-card__icon">
        <Icon name={feature.icon} size={24} />
      </div>
      <h3 className="feature-card__title">{feature.title}</h3>
      <p className="feature-card__desc">{feature.description}</p>
      <div className="feature-card__glow"></div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="features-section section" id="features">
      <div className="container">
        <div className="features-section__header">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">Built Different</h2>
          <p className="section-subtitle">
            We're not just another FiveM store. Here's why hundreds of server owners trust Matrix Studios.
          </p>
        </div>

        <div className="features-section__grid">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>

      {/* Background accent */}
      <div className="features-section__bg-accent"></div>
    </section>
  );
}
