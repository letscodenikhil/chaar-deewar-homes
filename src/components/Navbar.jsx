import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, ShieldCheck, LogOut, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSaved } from '../context/SavedContext.jsx';

export default function Navbar({ onOpenInquiry, onOpenLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count: savedCount } = useSaved();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Nikhil Estates Home">
          <span className="brand__mark" aria-hidden="true">N</span>
          <span className="brand__text">
            <span className="brand__name">Nikhil Estates</span>
            <span className="brand__tag">Property Advisory</span>
          </span>
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/listings" className="nav-link">
                Properties
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link">
                About &amp; Contact
              </NavLink>
            </li>
            {savedCount > 0 && (
              <li>
                <Link to="/listings?saved=true" className="nav-link nav-link--saved">
                  <Heart size={14} fill="currentColor" aria-hidden="true" />
                  Saved ({savedCount})
                </Link>
              </li>
            )}
            {user && (
              <li>
                <NavLink to="/admin" className="nav-link">
                  Dashboard
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href="tel:+919811045210" className="btn btn--ghost btn--sm desktop-only tabular">
            <Phone size={15} aria-hidden="true" />
            +91 98110 45210
          </a>

          {user ? (
            <button
              type="button"
              className="btn btn--outline btn--sm desktop-only"
              onClick={handleLogout}
            >
              <LogOut size={15} aria-hidden="true" />
              Sign out
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--outline btn--sm desktop-only"
              onClick={onOpenLogin}
            >
              <ShieldCheck size={15} aria-hidden="true" />
              Broker Console
            </button>
          )}

          <button
            type="button"
            className="btn btn--primary btn--sm desktop-only"
            onClick={() => onOpenInquiry({ intent: 'consultation' })}
          >
            Book Consultation
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-drawer" className="mobile-drawer" role="region" aria-label="Mobile menu">
          <NavLink to="/" end className="btn btn--ghost" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/listings" className="btn btn--ghost" onClick={closeMenu}>
            Properties
          </NavLink>
          {savedCount > 0 && (
            <Link to="/listings?saved=true" className="btn btn--ghost" onClick={closeMenu}>
              <Heart size={16} fill="#b46532" color="#b46532" aria-hidden="true" />
              Saved Shortlist ({savedCount})
            </Link>
          )}
          <NavLink to="/about" className="btn btn--ghost" onClick={closeMenu}>
            About &amp; Contact
          </NavLink>
          {user && (
            <NavLink to="/admin" className="btn btn--ghost" onClick={closeMenu}>
              Broker Dashboard
            </NavLink>
          )}
          <a href="tel:+919811045210" className="btn btn--ghost tabular" onClick={closeMenu}>
            <Phone size={16} aria-hidden="true" />
            +91 98110 45210
          </a>
          {user ? (
            <button type="button" className="btn btn--outline" onClick={handleLogout}>
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                closeMenu();
                onOpenLogin();
              }}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              Broker Console
            </button>
          )}
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              closeMenu();
              onOpenInquiry({ intent: 'consultation' });
            }}
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}
