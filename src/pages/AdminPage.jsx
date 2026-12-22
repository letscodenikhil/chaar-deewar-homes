import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Building2, MailOpen, Eye, CheckCircle2, RotateCcw } from 'lucide-react';
import { api, IS_DEMO_MODE } from '../api/client.js';
import { resetDemoData } from '../data/demoStore.js';
import { useAuth } from '../context/AuthContext.jsx';
import AdminPropertyModal from '../components/AdminPropertyModal.jsx';
import {
  formatPriceINR,
  formatArea,
  formatDate,
  STATUS_LABELS,
  INQUIRY_STATUS_LABELS,
  INTENT_LABELS,
} from '../utils/format.js';

export default function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('properties');
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, propsRes, inqRes] = await Promise.all([
        api.getStats(),
        api.getProperties({ limit: 50, includeAllStatuses: 'true' }),
        api.getInquiries(),
      ]);
      setStats(statsRes.stats);
      setProperties(propsRes.items || []);
      setInquiries(inqRes.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleDeleteProperty = async (prop) => {
    if (!window.confirm(`Delete "${prop.title}"?`)) return;
    try {
      await api.deleteProperty(prop._id);
      setProperties((prev) => prev.filter((p) => p._id !== prop._id));
      showToast('Property listing deleted.');
      const statsRes = await api.getStats();
      setStats(statsRes.stats);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleInquiryStatus = async (id, status) => {
    try {
      const res = await api.updateInquiry(id, { status });
      setInquiries((prev) => prev.map((item) => (item._id === id ? res.inquiry : item)));
      showToast(`Lead marked as ${INQUIRY_STATUS_LABELS[status]}.`);
      const statsRes = await api.getStats();
      setStats(statsRes.stats);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this client inquiry permanently?')) return;
    try {
      await api.deleteInquiry(id);
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      showToast('Inquiry deleted.');
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePropertySaved = (savedProp, wasEdit) => {
    if (wasEdit) {
      setProperties((prev) => prev.map((p) => (p._id === savedProp._id ? savedProp : p)));
      showToast('Property listing updated.');
    } else {
      setProperties((prev) => [savedProp, ...prev]);
      showToast('New property published.');
    }
    api.getStats().then((r) => setStats(r.stats)).catch(() => {});
  };

  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
          <div>
            <span className="eyebrow eyebrow--light">Broker Console</span>
            <h1>Welcome back, {user?.name || 'Nikhil'}</h1>
            <p>Manage live property listings, availability statuses, and incoming client leads.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {IS_DEMO_MODE && (
              <button
                type="button"
                className="btn btn--outline-light"
                onClick={() => {
                  if (!window.confirm('Reset listings and leads back to the default demo dataset?')) return;
                  resetDemoData();
                  loadAll();
                  showToast('Demo data restored to defaults.');
                }}
              >
                <RotateCcw size={16} aria-hidden="true" />
                Reset Demo Data
              </button>
            )}
            <button
              type="button"
              className="btn btn--accent"
              onClick={() => {
                setEditingProperty(null);
                setEditorOpen(true);
              }}
            >
              <Plus size={17} aria-hidden="true" />
              Add Property
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {IS_DEMO_MODE && (
            <div className="alert alert--info" style={{ marginBlockEnd: '1.25rem' }}>
              <span>
                <strong>Interactive Demo Mode:</strong> All additions, edits, new inquiries, and
                lead status updates are saved in your browser session so you can freely explore
                the broker workflow without a backend server.
              </span>
            </div>
          )}

          {toast && (
            <div role="status" aria-live="polite" className="alert alert--success" style={{ marginBlockEnd: '1.25rem' }}>
              <CheckCircle2 size={18} aria-hidden="true" />
              {toast}
            </div>
          )}

          {error && (
            <div role="alert" className="alert alert--error" style={{ marginBlockEnd: '1.25rem' }}>
              {error}
            </div>
          )}

          {stats && (
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-card__label">Total Listings</span>
                <div className="stat-card__value tabular">{stats.totalProperties}</div>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {stats.availableProperties} available
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Sale / Rent Mix</span>
                <div className="stat-card__value tabular">
                  {stats.saleCount} / {stats.rentCount}
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {stats.soldOrRentedCount} closed deals
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Client Inquiries</span>
                <div className="stat-card__value tabular">{stats.totalInquiries}</div>
                <span style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                  {stats.newInquiries} new leads
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Total Listing Views</span>
                <div className="stat-card__value tabular">{stats.totalViews}</div>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Across all properties
                </span>
              </div>
            </div>
          )}

          <div className="admin-tabs" role="tablist" aria-label="Dashboard sections">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'properties'}
              className={`pill ${tab === 'properties' ? 'active' : ''}`}
              onClick={() => setTab('properties')}
            >
              <Building2 size={14} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 6, verticalAlign: -2 }} />
              Listings ({properties.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'inquiries'}
              className={`pill ${tab === 'inquiries' ? 'active' : ''}`}
              onClick={() => setTab('inquiries')}
            >
              <MailOpen size={14} aria-hidden="true" style={{ display: 'inline', marginInlineEnd: 6, verticalAlign: -2 }} />
              Inquiries ({inquiries.length})
            </button>
          </div>

          {loading ? (
            <div className="empty-state">
              <p>Loading dashboard data…</p>
            </div>
          ) : tab === 'properties' ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>City</th>
                    <th>Price</th>
                    <th>Area</th>
                    <th>Status</th>
                    <th>Views</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-muted)' }}>
                        No listings yet. Click “Add Property” to create your first listing.
                      </td>
                    </tr>
                  ) : (
                    properties.map((prop) => (
                      <tr key={prop._id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                            <img
                              src={prop.images?.[0] || '/images/prop-apartment.jpg'}
                              alt=""
                              className="table-thumb"
                              width="64"
                              height="48"
                            />
                            <div>
                              <strong style={{ display: 'block' }}>{prop.title}</strong>
                              <span style={{ fontSize: '0.8rem', color: 'var(--ink-subtle)', textTransform: 'capitalize' }}>
                                {prop.type} · For {prop.purpose} {prop.featured ? '· Featured' : ''}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td>
                          {prop.locality}, {prop.city}
                        </td>
                        <td className="tabular">
                          <strong>{formatPriceINR(prop.price, prop.purpose)}</strong>
                        </td>
                        <td className="tabular">{formatArea(prop.areaSqFt)}</td>
                        <td>
                          <span className={`badge badge--${prop.status}`}>
                            {STATUS_LABELS[prop.status] || prop.status}
                          </span>
                        </td>
                        <td className="tabular">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Eye size={14} aria-hidden="true" />
                            {prop.views || 0}
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              aria-label={`Edit ${prop.title}`}
                              onClick={() => {
                                setEditingProperty(prop);
                                setEditorOpen(true);
                              }}
                            >
                              <Pencil size={14} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn--danger btn--sm"
                              aria-label={`Delete ${prop.title}`}
                              onClick={() => handleDeleteProperty(prop)}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Requirement</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Received</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-muted)' }}>
                        No client inquiries yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((inq) => (
                      <tr key={inq._id}>
                        <td>
                          <strong style={{ display: 'block' }}>{inq.name}</strong>
                          <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'block' }}>
                            <a href={`tel:${inq.phone}`} className="tabular">{inq.phone}</a>
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
                            <a href={`mailto:${inq.email}`}>{inq.email}</a>
                          </span>
                        </td>
                        <td>
                          <strong style={{ display: 'block', fontSize: '0.86rem' }}>
                            {INTENT_LABELS[inq.intent] || inq.intent}
                          </strong>
                          {inq.propertyTitle && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent)', display: 'block' }}>
                              {inq.propertyTitle}
                            </span>
                          )}
                          {inq.budget && (
                            <span style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)' }}>
                              Budget: {inq.budget}
                            </span>
                          )}
                        </td>
                        <td style={{ maxInlineSize: '280px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                          {inq.message}
                          {inq.preferredDate && (
                            <div style={{ marginBlockStart: 4, fontSize: '0.78rem', color: 'var(--ink)' }}>
                              Preferred date: <strong>{inq.preferredDate}</strong>
                            </div>
                          )}
                        </td>
                        <td>
                          <select
                            aria-label={`Update status for ${inq.name}`}
                            value={inq.status}
                            onChange={(e) => handleInquiryStatus(inq._id, e.target.value)}
                            style={{
                              padding: '0.35rem 0.6rem',
                              borderRadius: '6px',
                              border: '1px solid var(--border-strong)',
                              fontSize: '0.82rem',
                              background: '#fff',
                            }}
                          >
                            <option value="new">New Lead</option>
                            <option value="contacted">Contacted</option>
                            <option value="scheduled">Visit Scheduled</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="tabular" style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                          {formatDate(inq.createdAt)}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn--danger btn--sm"
                            aria-label={`Delete inquiry from ${inq.name}`}
                            onClick={() => handleDeleteInquiry(inq._id)}
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <AdminPropertyModal
        open={editorOpen}
        editing={editingProperty}
        onClose={() => {
          setEditorOpen(false);
          setEditingProperty(null);
        }}
        onSaved={handlePropertySaved}
      />
    </>
  );
}
