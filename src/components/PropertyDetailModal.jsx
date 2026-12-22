import { useEffect, useRef, useState } from 'react';
import {
  X,
  MapPin,
  CheckCircle2,
  Phone,
  Calendar,
  Compass,
  ShieldCheck,
  Car,
  BedDouble,
  Bath,
  Maximize2,
  Heart,
  MessageCircle,
} from 'lucide-react';
import { api } from '../api/client.js';
import { attachLightDismissFallback } from '../utils/dialogFallback.js';
import { formatPriceINR, formatArea, STATUS_LABELS } from '../utils/format.js';
import { useSaved } from '../context/SavedContext.jsx';
import EmiCalculator from './EmiCalculator.jsx';

export default function PropertyDetailModal({ property, onClose }) {
  const dialogRef = useRef(null);
  const { isSaved, toggleSaved } = useSaved();
  const [activeImage, setActiveImage] = useState(0);
  const [details, setDetails] = useState(property);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (property) {
      setActiveImage(0);
      setDetails(property);
      setFeedback(null);
      setForm({
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        message: `Hi Nikhil, I'd like to schedule a viewing for "${property.title}" in ${property.locality}, ${property.city}.`,
        website: '',
      });

      if (!dialog.open) dialog.showModal();

      // Increment view count & fetch freshest record from Atlas
      api
        .getProperty(property._id)
        .then((res) => {
          if (res?.property) setDetails(res.property);
        })
        .catch(() => {
          // keep cached property object if fetch fails
        });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [property]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const detachFallback = attachLightDismissFallback(dialog);
    const onCloseEvent = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', onCloseEvent);
    return () => {
      detachFallback();
      dialog.removeEventListener('close', onCloseEvent);
    };
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!details) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.submitInquiry({
        ...form,
        intent: 'site_visit',
        property: details._id,
        propertyTitle: details.title,
      });
      setFeedback({ type: 'success', text: res.message });
      setForm((prev) => ({ ...prev, name: '', email: '', phone: '', preferredDate: '' }));
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const images = details?.images?.length ? details.images : ['/images/prop-apartment.jpg'];

  return (
    <dialog
      ref={dialogRef}
      className="modal modal--wide"
      closedby="any"
      aria-labelledby="property-detail-title"
    >
      {details && (
        <>
          <div className="modal__header">
            <div>
              <span className={`badge badge--${details.status || 'available'}`}>
                {STATUS_LABELS[details.status] || details.status}
              </span>
              <h1 id="property-detail-title" style={{ marginBlockStart: '0.4rem' }}>
                {details.title}
              </h1>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={15} aria-hidden="true" />
                {details.address}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className={`icon-btn ${isSaved(details._id) ? 'save-btn--inline-active' : ''}`}
                aria-label={isSaved(details._id) ? 'Remove from shortlist' : 'Save to shortlist'}
                aria-pressed={isSaved(details._id)}
                onClick={() => toggleSaved(details._id)}
              >
                <Heart size={18} fill={isSaved(details._id) ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close property details"
                onClick={() => dialogRef.current?.close()}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="modal__body">
            <div className="detail-grid">
              <div>
                <div className="detail-gallery__main">
                  <img
                    src={images[activeImage] || images[0]}
                    alt={`${details.title} view ${activeImage + 1}`}
                    width="800"
                    height="600"
                  />
                </div>
                {images.length > 1 && (
                  <div className="detail-gallery__thumbs" role="group" aria-label="Property gallery">
                    {images.map((src, idx) => (
                      <button
                        key={src + idx}
                        type="button"
                        className={`detail-thumb ${idx === activeImage ? 'active' : ''}`}
                        aria-label={`Show image ${idx + 1}`}
                        onClick={() => setActiveImage(idx)}
                      >
                        <img src={src} alt="" width="120" height="90" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="detail-specs">
                  <div className="detail-spec">
                    <span className="detail-spec__label">Price</span>
                    <span className="detail-spec__val tabular">
                      {formatPriceINR(details.price, details.purpose)}
                    </span>
                  </div>
                  <div className="detail-spec">
                    <span className="detail-spec__label">Built-up / Area</span>
                    <span className="detail-spec__val tabular">
                      <Maximize2 size={13} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 4 }} />
                      {formatArea(details.areaSqFt)}
                    </span>
                  </div>
                  <div className="detail-spec">
                    <span className="detail-spec__label">Facing</span>
                    <span className="detail-spec__val">
                      <Compass size={13} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 4 }} />
                      {details.facing || 'East'}
                    </span>
                  </div>
                  {details.bedrooms > 0 && (
                    <div className="detail-spec">
                      <span className="detail-spec__label">Bedrooms</span>
                      <span className="detail-spec__val tabular">
                        <BedDouble size={13} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 4 }} />
                        {details.bedrooms} BHK
                      </span>
                    </div>
                  )}
                  {details.bathrooms > 0 && (
                    <div className="detail-spec">
                      <span className="detail-spec__label">Bathrooms</span>
                      <span className="detail-spec__val tabular">
                        <Bath size={13} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 4 }} />
                        {details.bathrooms}
                      </span>
                    </div>
                  )}
                  <div className="detail-spec">
                    <span className="detail-spec__label">Parking</span>
                    <span className="detail-spec__val tabular">
                      <Car size={13} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 4 }} />
                      {details.parking} Spaces
                    </span>
                  </div>
                </div>

                <h2 style={{ fontSize: '1.45rem', marginBlockEnd: '0.5rem' }}>Overview</h2>
                <p style={{ color: 'var(--ink-muted)', lineHeight: 1.7 }}>{details.description}</p>

                {details.features?.length > 0 && (
                  <div style={{ marginBlockStart: '1.35rem' }}>
                    <h2 style={{ fontSize: '1.35rem' }}>Highlights &amp; Amenities</h2>
                    <ul className="feature-list">
                      {details.features.map((feat) => (
                        <li key={feat} className="feature-chip">
                          <CheckCircle2 size={14} aria-hidden="true" color="#b46532" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div
                  style={{
                    marginBlockStart: '1.35rem',
                    padding: '0.9rem 1rem',
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.84rem',
                    color: 'var(--ink-muted)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ShieldCheck size={15} aria-hidden="true" color="#18573a" />
                    RERA: <strong className="tabular">{details.reraId || 'Verified'}</strong>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={15} aria-hidden="true" />
                    Possession: <strong>{details.possession || 'Ready to Move'}</strong>
                  </span>
                </div>

                {details.purpose === 'sale' && details.price > 0 && (
                  <EmiCalculator price={details.price} />
                )}
              </div>

              <div>
                <div className="detail-sidebar-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem' }}>
                    <img
                      src="/images/agent-nikhil.jpg"
                      alt="Nikhil Sharma"
                      width="52"
                      height="52"
                      style={{
                        inlineSize: 52,
                        blockSize: 52,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        objectPosition: 'top',
                      }}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.98rem' }}>Nikhil Sharma</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
                        Principal Property Advisor
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBlockEnd: '1rem' }}>
                    <a
                      href="tel:+919811045210"
                      className="btn btn--outline btn--sm tabular"
                      style={{ inlineSize: '100%' }}
                    >
                      <Phone size={15} aria-hidden="true" />
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/919811045210?text=${encodeURIComponent(`Hi Nikhil, I'm interested in "${details.title}" (${details.locality}, ${details.city}).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--whatsapp btn--sm"
                      style={{ inlineSize: '100%' }}
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>

                  <h2 style={{ fontSize: '1.35rem', marginBlockEnd: '0.75rem' }}>
                    Schedule a Private Visit
                  </h2>

                  {feedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`alert alert--${feedback.type}`}
                      style={{ marginBlockEnd: '0.9rem' }}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <div className="visually-hidden" aria-hidden="true">
                      <label htmlFor="detail-website">Website</label>
                      <input
                        id="detail-website"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="detail-name">Full name *</label>
                      <input
                        id="detail-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="detail-email">Email *</label>
                      <input
                        id="detail-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="detail-phone">Phone *</label>
                      <input
                        id="detail-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="detail-date">Preferred visit date</label>
                      <input
                        id="detail-date"
                        name="preferredDate"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="detail-message">Message *</label>
                      <textarea
                        id="detail-message"
                        name="message"
                        required
                        rows="3"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        style={{ minBlockSize: '86px' }}
                      />
                    </div>

                    <button type="submit" className="btn btn--primary" disabled={submitting}>
                      {submitting ? 'Sending request…' : 'Request Site Visit'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
