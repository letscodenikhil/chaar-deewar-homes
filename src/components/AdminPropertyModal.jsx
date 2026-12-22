import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../api/client.js';
import { attachLightDismissFallback } from '../utils/dialogFallback.js';
import { PROPERTY_TYPES, IMAGE_PRESETS } from '../utils/format.js';

const EMPTY_FORM = {
  title: '',
  purpose: 'sale',
  type: 'apartment',
  status: 'available',
  price: '',
  areaSqFt: '',
  bedrooms: 3,
  bathrooms: 3,
  parking: 2,
  city: 'Gurugram',
  locality: '',
  address: '',
  description: '',
  featuresText: 'Power Backup, 24×7 Security, Covered Parking',
  imageUrl: '/images/prop-apartment.jpg',
  featured: false,
  reraId: '',
  facing: 'East',
  possession: 'Ready to Move',
};

export default function AdminPropertyModal({ open, editing, onClose, onSaved }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setError('');
      if (editing) {
        setForm({
          title: editing.title || '',
          purpose: editing.purpose || 'sale',
          type: editing.type || 'apartment',
          status: editing.status || 'available',
          price: editing.price || '',
          areaSqFt: editing.areaSqFt || '',
          bedrooms: editing.bedrooms ?? 0,
          bathrooms: editing.bathrooms ?? 0,
          parking: editing.parking ?? 1,
          city: editing.city || '',
          locality: editing.locality || '',
          address: editing.address || '',
          description: editing.description || '',
          featuresText: (editing.features || []).join(', '),
          imageUrl: editing.images?.[0] || '/images/prop-apartment.jpg',
          featured: Boolean(editing.featured),
          reraId: editing.reraId || '',
          facing: editing.facing || 'East',
          possession: editing.possession || 'Ready to Move',
        });
      } else {
        setForm(EMPTY_FORM);
      }
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, editing]);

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

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payload = {
        title: form.title,
        purpose: form.purpose,
        type: form.type,
        status: form.status,
        price: Number(form.price),
        areaSqFt: Number(form.areaSqFt),
        bedrooms: Number(form.bedrooms) || 0,
        bathrooms: Number(form.bathrooms) || 0,
        parking: Number(form.parking) || 0,
        city: form.city,
        locality: form.locality,
        address: form.address,
        description: form.description,
        features: form.featuresText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        images: [form.imageUrl.trim() || '/images/prop-apartment.jpg'],
        featured: Boolean(form.featured),
        reraId: form.reraId,
        facing: form.facing,
        possession: form.possession,
      };

      const res = editing
        ? await api.updateProperty(editing._id, payload)
        : await api.createProperty(payload);

      onSaved(res.property, Boolean(editing));
      dialogRef.current?.close();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal modal--wide"
      closedby="closerequest"
      aria-labelledby="admin-prop-modal-title"
    >
      <div className="modal__header">
        <div>
          <h1 id="admin-prop-modal-title">
            {editing ? 'Edit Property Listing' : 'Add New Property'}
          </h1>
          <p>Changes save directly to your MongoDB Atlas collection.</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close property editor"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="modal__body">
        {error && (
          <div role="alert" className="alert alert--error" style={{ marginBlockEnd: '1rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field span-2">
            <label htmlFor="prop-title">Listing title *</label>
            <input
              id="prop-title"
              required
              minLength={4}
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="e.g. Emerald Courtyard 4BHK Villa"
            />
          </div>

          <div className="field">
            <label htmlFor="prop-purpose">Purpose *</label>
            <select id="prop-purpose" value={form.purpose} onChange={(e) => set('purpose', e.target.value)}>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="prop-type">Property type *</label>
            <select id="prop-type" value={form.type} onChange={(e) => set('type', e.target.value)}>
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="prop-status">Status *</label>
            <select id="prop-status" value={form.status} onChange={(e) => set('status', e.target.value)}>
              <option value="available">Available</option>
              <option value="under_offer">Under Offer</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="prop-price">
              Price in INR ({form.purpose === 'rent' ? 'per month' : 'total'}) *
            </label>
            <input
              id="prop-price"
              type="number"
              required
              min="1"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              placeholder={form.purpose === 'rent' ? '95000' : '24500000'}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-area">Area (sq. ft.) *</label>
            <input
              id="prop-area"
              type="number"
              required
              min="1"
              value={form.areaSqFt}
              onChange={(e) => set('areaSqFt', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-city">City *</label>
            <input
              id="prop-city"
              required
              value={form.city}
              onChange={(e) => set('city', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-locality">Locality / Sector *</label>
            <input
              id="prop-locality"
              required
              value={form.locality}
              onChange={(e) => set('locality', e.target.value)}
              placeholder="e.g. DLF Phase 1"
            />
          </div>

          <div className="field span-2">
            <label htmlFor="prop-address">Full street address *</label>
            <input
              id="prop-address"
              required
              value={form.address}
              onChange={(e) => set('address', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-bedrooms">Bedrooms (0 for plot/office)</label>
            <input
              id="prop-bedrooms"
              type="number"
              min="0"
              max="20"
              value={form.bedrooms}
              onChange={(e) => set('bedrooms', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-bathrooms">Bathrooms</label>
            <input
              id="prop-bathrooms"
              type="number"
              min="0"
              max="20"
              value={form.bathrooms}
              onChange={(e) => set('bathrooms', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-parking">Parking spaces</label>
            <input
              id="prop-parking"
              type="number"
              min="0"
              max="20"
              value={form.parking}
              onChange={(e) => set('parking', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-facing">Facing direction</label>
            <input
              id="prop-facing"
              value={form.facing}
              onChange={(e) => set('facing', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-possession">Possession timeline</label>
            <input
              id="prop-possession"
              value={form.possession}
              onChange={(e) => set('possession', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="prop-rera">RERA registration ID</label>
            <input
              id="prop-rera"
              value={form.reraId}
              onChange={(e) => set('reraId', e.target.value)}
            />
          </div>

          <div className="field span-2">
            <label htmlFor="prop-image-url">Cover image URL *</label>
            <input
              id="prop-image-url"
              required
              value={form.imageUrl}
              onChange={(e) => set('imageUrl', e.target.value)}
              placeholder="/images/hero-villa.jpg or https://..."
            />
            <div className="pill-group" style={{ marginBlockStart: '0.35rem' }}>
              {IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  className={`pill ${form.imageUrl === preset.url ? 'active' : ''}`}
                  onClick={() => set('imageUrl', preset.url)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field span-2">
            <label htmlFor="prop-features">Key highlights (comma separated)</label>
            <input
              id="prop-features"
              value={form.featuresText}
              onChange={(e) => set('featuresText', e.target.value)}
            />
          </div>

          <div className="field span-2">
            <label htmlFor="prop-desc">Description *</label>
            <textarea
              id="prop-desc"
              required
              minLength={20}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>

          <div className="span-2" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <input
              id="prop-featured"
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
              style={{ inlineSize: 18, blockSize: 18, accentColor: '#1c3a30' }}
            />
            <label htmlFor="prop-featured" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
              Feature this property on the home page
            </label>
          </div>

          <div className="span-2" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginBlockStart: '0.5rem' }}>
            <button type="button" className="btn btn--outline" onClick={() => dialogRef.current?.close()}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? 'Saving…' : editing ? 'Save Changes' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
