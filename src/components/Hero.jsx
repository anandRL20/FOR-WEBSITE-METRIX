import { Link } from 'react-router-dom';
import { stats } from '../data/products';
import { IconDiscord } from './Icons';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      {/* Background effects */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
        <div className="hero__grid"></div>
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <div className="hero__badge animate-fade-in-up">
            <span className="hero__badge-dot"></span>
            Premium FiveM Resources
          </div>

          <h1 className="hero__title animate-fade-in-up animate-delay-1">
            Premium Quality.
            <br />
            <span className="hero__title-gradient">Unbeatable Prices.</span>
          </h1>

          <p className="hero__subtitle animate-fade-in-up animate-delay-2">
            Elevate your FiveM server with top-tier scripts, custom vehicles,
            and MLO interiors — all at prices that won't break the bank.
            Built by developers, for developers.
          </p>

          <div className="hero__actions animate-fade-in-up animate-delay-3">
            <Link to="/store" className="btn btn-primary">
              Browse Store
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <IconDiscord size={18} />
              Join Discord
            </a>
          </div>
        </div>

        <div className="hero__visual animate-fade-in-up animate-delay-4">
          <div className="hero__logo-wrapper">
            <div className="hero__logo-glow"></div>
            <img src="/MX.png" alt="Matrix Studios" className="hero__logo" />
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="hero__stats container">
        {stats.map((stat, i) => (
          <div key={i} className={`hero__stat animate-fade-in-up animate-delay-${i + 3}`}>
            <span className="hero__stat-value">{stat.value}</span>
            <span className="hero__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
