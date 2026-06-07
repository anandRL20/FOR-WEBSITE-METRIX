import { Link } from 'react-router-dom';
import { IconHeart, IconDiscord, IconYouTube, IconTikTok, IconChevronRight } from './Icons';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="container">
        {/* Top bar — Newsletter / Brand */}
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brand-top">
              <img src="/MX.png" alt="Matrix Studios" className="footer__logo" />
              <span className="footer__name">
                MATRIX<span className="footer__name-accent"> STUDIOS</span>
              </span>
            </div>
            <p className="footer__desc">
              Premium FiveM resources at unbeatable prices. Elevate your server with our
              hand-crafted scripts, vehicles, and MLOs.
            </p>
          </div>

          <div className="footer__socials">
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Discord">
              <IconDiscord size={18} />
            </a>
            <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="YouTube">
              <IconYouTube size={18} />
            </a>
            <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="TikTok">
              <IconTikTok size={18} />
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div className="footer__grid">
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              <li>
                <Link to="/" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/store" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Store</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Categories</h4>
            <ul className="footer__links">
              <li>
                <Link to="/store" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Custom Vehicles</span>
                </Link>
              </li>
              <li>
                <Link to="/store" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Scripts & HUDs</span>
                </Link>
              </li>
              <li>
                <Link to="/store" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>MLO Interiors</span>
                </Link>
              </li>
              <li>
                <Link to="/store" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Emergency Vehicles</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Support</h4>
            <ul className="footer__links">
              <li>
                <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Discord Server</span>
                </a>
              </li>
              <li>
                <a href="#" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Documentation</span>
                </a>
              </li>
              <li>
                <a href="#" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Terms of Service</span>
                </a>
              </li>
              <li>
                <a href="#" className="footer__link">
                  <IconChevronRight size={14} />
                  <span>Refund Policy</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Matrix Studios. All rights reserved.
          </p>
          <p className="footer__tagline">
            Built with <IconHeart size={13} className="footer__heart" /> for the FiveM community
          </p>
        </div>
      </div>
    </footer>
  );
}
