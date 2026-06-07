import { IconDiscord, IconCheck, IconChevronRight } from './Icons';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta section" id="contact">
      <div className="container">
        <div className="cta__card">
          {/* Decorative border gradient */}
          <div className="cta__border-glow"></div>

          <div className="cta__inner">
            {/* Left content */}
            <div className="cta__content">
              <span className="section-label">Get Started</span>
              <h2 className="cta__title">Ready to Level Up Your Server?</h2>
              <p className="cta__subtitle">
                Join our Discord community to browse the full catalog, get exclusive discounts,
                and be the first to know about new releases.
              </p>

              <ul className="cta__perks">
                <li className="cta__perk">
                  <span className="cta__perk-icon"><IconCheck size={14} /></span>
                  Free updates for life
                </li>
                <li className="cta__perk">
                  <span className="cta__perk-icon"><IconCheck size={14} /></span>
                  24/7 Discord support
                </li>
                <li className="cta__perk">
                  <span className="cta__perk-icon"><IconCheck size={14} /></span>
                  Exclusive member deals
                </li>
                <li className="cta__perk">
                  <span className="cta__perk-icon"><IconCheck size={14} /></span>
                  Early access to releases
                </li>
              </ul>
            </div>

            {/* Right action panel */}
            <div className="cta__action-panel">
              <div className="cta__discord-card">
                <div className="cta__discord-icon-wrapper">
                  <IconDiscord size={32} />
                </div>
                <h3 className="cta__discord-title">Join Our Community</h3>
                <p className="cta__discord-desc">
                  Connect with 200+ server owners and developers
                </p>
                <a
                  href="https://discord.gg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary cta__discord-btn"
                >
                  <IconDiscord size={18} />
                  Join Discord
                  <IconChevronRight size={16} />
                </a>
              </div>

              <a href="#products" className="cta__browse-link">
                <span>Browse Products</span>
                <IconChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
