import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" aria-label="Nikhil Estates Home">
              <span
                className="brand__mark"
                aria-hidden="true"
                style={{ backgroundColor: '#b46532', color: '#fff' }}
              >
                N
              </span>
              <span className="brand__text">
                <span className="brand__name" style={{ color: '#fff' }}>
                  Nikhil Estates
                </span>
                <span className="brand__tag" style={{ color: '#b8c2bc' }}>
                  Property Advisory
                </span>
              </span>
            </Link>
            <p
              style={{
                marginBlockStart: '1rem',
                color: '#b8c2bc',
                fontSize: '0.92rem',
                maxInlineSize: '26rem',
              }}
            >
              Independent property advisory specializing in verified residences, commercial leases,
              and clear-title investment plots across NCR and Jaipur.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/listings">All Properties</Link></li>
              <li><Link to="/listings?purpose=sale">Homes for Sale</Link></li>
              <li><Link to="/listings?purpose=rent">Properties for Rent</Link></li>
              <li><Link to="/listings?type=commercial">Commercial Spaces</Link></li>
              <li><Link to="/listings?type=plot">Residential Plots</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li><Link to="/about">About Nikhil</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInquiry({ intent: 'sell' })}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'inherit',
                    font: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  Sell or List With Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInquiry({ intent: 'consultation' })}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'inherit',
                    font: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  Schedule Site Visit
                </button>
              </li>
              <li><Link to="/about#process">Registry &amp; Due Diligence</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Office</h3>
            <ul>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={15} aria-hidden="true" />
                <a href="tel:+919811045210" className="tabular">+91 98110 45210</a>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={15} aria-hidden="true" />
                <a href="mailto:hello@nikhilestates.in">hello@nikhilestates.in</a>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPin size={15} aria-hidden="true" style={{ marginBlockStart: '0.2rem', flexShrink: 0 }} />
                <span>Suite 402, Galleria Boulevard, DLF Phase 4, Gurugram</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nikhil Estates. All rights reserved.</span>
          <span>RERA Registered Advisory · HARERA / UPRERA / RAJ</span>
        </div>
      </div>
    </footer>
  );
}
