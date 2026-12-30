import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="sram-footer">
      <div className="sram-footer-inner">
        <div className="sram-footer-top">
          <div className="sram-footer-brand">
            <img
              src="/logo.jpeg"
              alt="SRAM India Group"
              className="sram-footer-logo"
            />
            <div className="sram-footer-wordmark-wrap">
              <h2 className="sram-footer-wordmark">SRAM INDIA</h2>
              <p className="sram-footer-subwordmark">GROUP OF COMPANIES</p>
            </div>
          </div>

          <div className="sram-footer-columns">
            <div className="sram-footer-col">
              <h3 className="sram-footer-heading">Discover</h3>
              <ul className="sram-footer-list">
                <li>
                  <Link to="/about">About the group</Link>
                </li>
                <li>
                  <Link to="/companies">Our businesses</Link>
                </li>
                <li>
                  <Link to="/news">News &amp; media</Link>
                </li>
              </ul>
            </div>

            <div className="sram-footer-col">
              <h3 className="sram-footer-heading">Connect</h3>
              <ul className="sram-footer-list">
                <li>
                  <Link to="/careers">Careers</Link>
                </li>
                <li>
                  <Link to="/contact">Contact us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="sram-footer-divider" />

        <div className="sram-footer-bottom">
          <p className="sram-footer-copy">© SRAM India Group</p>

          <div className="sram-footer-legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
          </div>

          <button
            type="button"
            className="sram-footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>
        </div>
      </div>

      <div className="sram-footer-stripe" aria-hidden="true">
        <span className="footer-stripe-navy" />
        <span className="footer-stripe-copper" />
        <span className="footer-stripe-stone" />
      </div>
    </footer>
  );
}
