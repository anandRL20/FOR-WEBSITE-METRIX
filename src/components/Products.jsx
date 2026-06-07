import { useState, useRef, useEffect } from 'react';
import { products, categories } from '../data/products';
import { Icon } from './Icons';
import './Products.css';

function ProductCard({ product, index }) {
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

  const badgeMap = {
    sale: { label: 'SALE', className: 'badge-sale' },
    popular: { label: 'POPULAR', className: 'badge-popular' },
    new: { label: 'NEW', className: 'badge-new' },
  };

  const badgeInfo = badgeMap[product.badge];

  return (
    <div
      ref={ref}
      className={`product-card glass-card ${isVisible ? 'product-card--visible' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
      id={`product-${product.id}`}
    >
      <div className="product-card__image-wrapper">
        <img src={product.image} alt={product.title} className="product-card__image" loading="lazy" />
        <div className="product-card__overlay">
          <button className="btn btn-primary btn-sm">View Details</button>
        </div>
        {badgeInfo && (
          <span className={`badge ${badgeInfo.className} product-card__badge`}>
            {badgeInfo.label}
          </span>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <div className="product-card__rating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span>{product.rating}</span>
            <span className="product-card__reviews">({product.reviews})</span>
          </div>
        </div>

        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__desc">{product.description}</p>

        <div className="product-card__features">
          {product.features.slice(0, 3).map((feat, i) => (
            <span key={i} className="product-card__feature">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {feat}
            </span>
          ))}
        </div>

        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__price-current">${product.price}</span>
            {product.originalPrice && (
              <span className="product-card__price-original">${product.originalPrice}</span>
            )}
          </div>
          <button className="btn btn-secondary btn-sm product-card__buy">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="products section" id="products">
      <div className="container">
        <div className="products__header">
          <span className="section-label">Store</span>
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            Browse polished FiveM vehicles, scripts, and interiors built for active roleplay servers.
            Every release is performance-tuned, documented for quick setup, and priced for growing communities.
          </p>
        </div>

        <div className="products__filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`products__filter ${activeCategory === cat.id ? 'products__filter--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="products__filter-icon"><Icon name={cat.icon} size={16} /></span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="products__grid">
          {filteredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="products__empty">
            <p>No products found in this category yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
