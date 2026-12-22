import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client.js';

export default function AboutContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    intent: 'consultation',
    budget: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.submitInquiry(form);
      setFeedback({ type: 'success', text: res.message });
      setForm({
        name: '',
        email: '',
        phone: '',
        intent: 'consultation',
        budget: '',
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
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">About &amp; Contact</span>
          <h1>Straightforward Real Estate Advice</h1>
          <p>
            Work directly with Nikhil Sharma for buying, selling, commercial leasing, and verified
            land investments across Gurugram, South Delhi, Noida, and Jaipur.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <div className="about-split__portrait">
            <img
              src="/images/agent-nikhil.jpg"
              alt="Nikhil Sharma, Founder of Nikhil Estates"
              width="600"
              height="800"
            />
            <div className="about-split__caption">
              <strong>Nikhil Sharma</strong>
              <span>12+ Years · NCR &amp; Jaipur Specialist</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="section-title">Built on Trust, Local Data &amp; Clean Closings</h2>
            <p className="section-subtitle" style={{ marginBlockStart: '1rem' }}>
              Real estate transactions are often the largest financial commitments a family makes.
              Nikhil Estates avoids cluttered portals and pushy call centers — every client works
              directly with Nikhil from the first discovery call through final registration.
            </p>

            <div className="about-points" id="process">
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span><strong>1. Discovery:</strong> Clear brief on budget, location &amp; timeline</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span><strong>2. Shortlist:</strong> Curated, physically visited options only</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span><strong>3. Due Diligence:</strong> Title chain, RERA &amp; encumbrance review</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span><strong>4. Closing:</strong> Price negotiation, loans &amp; registry handover</span>
              </div>
            </div>

            <div className="alert alert--info">
              <ShieldCheck size={18} aria-hidden="true" style={{ flexShrink: 0, marginBlockStart: 2 }} />
              <span>
                Registered Advisory across HARERA Gurugram, UPRERA Noida, and RERA Rajasthan.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--warm" id="contact">
        <div className="container contact-grid">
          <div className="info-card">
            <span className="eyebrow">Direct Contact</span>
            <h2 style={{ fontSize: '2.1rem', marginBlockStart: '0.5rem' }}>
              Visit or Reach Our Office
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBlockStart: '0.5rem' }}>
              Prefer a phone call or in-person meeting over coffee? Reach out directly below.
            </p>

            <div className="contact-list">
              <div className="contact-list__item">
                <span className="contact-list__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Phone &amp; WhatsApp</strong>
                  <p>
                    <a href="tel:+919811045210" className="tabular">+91 98110 45210</a>
                  </p>
                </div>
              </div>

              <div className="contact-list__item">
                <span className="contact-list__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href="mailto:hello@nikhilestates.in">hello@nikhilestates.in</a>
                  </p>
                </div>
              </div>

              <div className="contact-list__item">
                <span className="contact-list__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Office Address</strong>
                  <p style={{ color: 'var(--ink-muted)' }}>
                    Suite 402, Galleria Boulevard, DLF Phase 4, Gurugram, Haryana 122009
                  </p>
                </div>
              </div>

              <div className="contact-list__item">
                <span className="contact-list__icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Hours</strong>
                  <p style={{ color: 'var(--ink-muted)' }}>
                    Mon – Sat: 9:30 AM – 7:30 PM · Sun by appointment
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h2 style={{ fontSize: '2.1rem' }}>Send an Inquiry</h2>
            <p style={{ color: 'var(--ink-muted)', marginBlockStart: '0.35rem', marginBlockEnd: '1.25rem' }}>
              Share your requirement and Nikhil will respond within 2 business hours.
            </p>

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
                <label htmlFor="c-website">Website</label>
                <input
                  id="c-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="c-name">Full name *</label>
                <input
                  id="c-name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="c-phone">Phone number *</label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="c-email">Email address *</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="c-intent">Inquiry type</label>
                <select
                  id="c-intent"
                  value={form.intent}
                  onChange={(e) => setForm({ ...form, intent: e.target.value })}
                >
                  <option value="consultation">General Advisory</option>
                  <option value="buy">Buy a Property</option>
                  <option value="rent">Rent / Lease Space</option>
                  <option value="sell">Sell / List My Property</option>
                  <option value="site_visit">Site Visit</option>
                </select>
              </div>

              <div className="field span-2">
                <label htmlFor="c-budget">Budget range (optional)</label>
                <input
                  id="c-budget"
                  placeholder="e.g. ₹2 Cr – ₹5 Cr"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                />
              </div>

              <div className="field span-2">
                <label htmlFor="c-message">Message *</label>
                <textarea
                  id="c-message"
                  required
                  minLength={10}
                  placeholder="Tell Nikhil what you're looking to buy, rent, or sell..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <div className="span-2">
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
