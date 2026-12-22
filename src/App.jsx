import { useState, useCallback, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PropertyDetailModal from './components/PropertyDetailModal.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import AdminLoginModal from './components/AdminLoginModal.jsx';
import HomePage from './pages/HomePage.jsx';
import ListingsPage from './pages/ListingsPage.jsx';
import AboutContactPage from './pages/AboutContactPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import { useAuth } from './context/AuthContext.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { user, checking } = useAuth();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [inquiryConfig, setInquiryConfig] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const openInquiry = useCallback((config = {}) => {
    if (config && config._id) {
      setInquiryConfig({
        intent: 'site_visit',
        propertyId: config._id,
        propertyTitle: config.title,
      });
    } else {
      setInquiryConfig(config);
    }
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar
        onOpenInquiry={openInquiry}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSelectProperty={setSelectedProperty}
                onOpenInquiry={openInquiry}
              />
            }
          />
          <Route
            path="/listings"
            element={
              <ListingsPage
                onSelectProperty={setSelectedProperty}
                onOpenInquiry={openInquiry}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutContactPage onOpenInquiry={openInquiry} />}
          />
          <Route
            path="/admin"
            element={
              checking ? (
                <section className="section">
                  <div className="container">
                    <div className="empty-state">
                      <p>Checking session…</p>
                    </div>
                  </div>
                </section>
              ) : user ? (
                <AdminPage />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenInquiry={openInquiry} />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />

      <InquiryModal
        config={inquiryConfig}
        onClose={() => setInquiryConfig(null)}
      />

      <AdminLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
      />

      <a
        href="https://wa.me/919811045210?text=Hi%20Nikhil%2C%20I%27d%20like%20to%20discuss%20a%20property."
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with Nikhil on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span className="whatsapp-fab__label">WhatsApp</span>
      </a>
    </>
  );
}
