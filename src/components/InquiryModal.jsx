import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../api/client.js';
import { attachLightDismissFallback } from '../utils/dialogFallback.js';

export default function InquiryModal({ config, onClose }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    intent: 'consultation',
    budget: '',
    preferredDate: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (config) {
      setFeedback(null);
      setForm({
        name: '',
        email: '',
        phone: '',
        intent: config.intent || 'consultation',
        budget: '',
        preferredDate: '',
        message: config.propertyTitle
          ? `Hi Nikhil, I'd like more details and a private visit for "${config.propertyTitle}".`
          : '',
        website: '',
      });
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [config]);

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
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.submitInquiry({
        ...form,
        property: config?.propertyId || null,
        propertyTitle: config?.propertyTitle || '',
      });
      setFeedback({ type: 'success', text: res.message });
      setForm({
        name: '',
        email: '',
        phone: '',
        intent: config?.intent || 'consultation',
        budget: '',
        preferredDate: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      closedby="any"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="modal__header">
        <div>
          <h1 id="inquiry-modal-title">
            {config?.propertyTitle ? 'Book a Private Visit' : 'Speak With Nikhil'}
          </h1>
          <p>
            {config?.propertyTitle
              ? `Inquiry for ${config.propertyTitle}`
              : 'Buying, selling, leasing, or evaluating a plot — get direct advisory.'}
          </p>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close inquiry modal"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="modal__body">
        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`alert alert--${feedback.type}`}
            style={{ marginBlockEnd: '1rem' }}
          >
            {feedback.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="inq-website">Website</label>
            <input
              id="inq-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="inq-name">Full name *</label>
            <input
              id="inq-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="inq-phone">Phone number *</label>
            <input
              id="inq-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="inq-email">Email address *</label>
            <input
              id="inq-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="inq-intent">How can we help?</label>
            <select
              id="inq-intent"
              name="intent"
              value={form.intent}
              onChange={(e) => setForm({ ...form, intent: e.target.value })}
            >
              <option value="consultation">General Advisory</option>
              <option value="buy">Buy a Property</option>
              <option value="rent">Rent / Lease Space</option>
              <option value="sell">Sell / List My Property</option>
              <option value="site_visit">Schedule a Site Visit</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="inq-budget">Target budget (optional)</label>
            <input
              id="inq-budget"
              name="budget"
              type="text"
              placeholder="e.g. ₹2.5 Cr – ₹4 Cr"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="inq-date">Preferred date (optional)</label>
            <input
              id="inq-date"
              name="preferredDate"
              type="date"
              value={form.preferredDate}
              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            />
          </div>

          <div className="field span-2">
            <label htmlFor="inq-message">Your requirement *</label>
            <textarea
              id="inq-message"
              name="message"
              required
              minLength={10}
              placeholder="Share preferred city, locality, size, timeline, or property details..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <div className="span-2" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? 'Submitting…' : 'Send Inquiry'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
