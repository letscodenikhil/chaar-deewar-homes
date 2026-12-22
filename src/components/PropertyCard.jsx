import { MapPin, BedDouble, Bath, Maximize2, ArrowUpRight, Heart } from 'lucide-react';
import { formatPriceINR, formatArea, STATUS_LABELS } from '../utils/format.js';
import { useSaved } from '../context/SavedContext.jsx';

export default function PropertyCard({ property, onSelect, onInquire }) {
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(property._id);
  const coverImage = property.images?.[0] || '/images/prop-apartment.jpg';
  const statusLabel = STATUS_LABELS[property.status] || property.status;

  return (
    <article className="property-card">
      <div className="property-card__media">
        <img
          src={coverImage}
          alt={property.title}
          className="property-card__img"
          width="800"
          height="600"
          loading="lazy"
        />
        <div className="property-card__badges">
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span className={`badge ${property.purpose === 'sale' ? 'badge--dark' : 'badge--accent'}`}>
              {property.purpose === 'sale' ? 'For Sale' : 'For Rent'}
            </span>
            <span className={`badge badge--${property.status || 'available'}`}>
              {statusLabel}
            </span>
          </div>
          <button
            type="button"
            className={`save-btn ${saved ? 'saved' : ''}`}
            aria-label={saved ? `Remove ${property.title} from shortlist` : `Save ${property.title} to shortlist`}
            aria-pressed={saved}
            onClick={() => toggleSaved(property._id)}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="property-card__head">
        <div className="property-card__price-row">
          <span className="property-card__price tabular">
            {formatPriceINR(property.price, property.purpose)}
          </span>
          <span className="property-card__type">{property.type}</span>
        </div>
        <h3 className="property-card__title">{property.title}</h3>
      </div>

      <div className="property-card__body">
        <p className="property-card__location">
          <MapPin size={15} aria-hidden="true" />
          <span>
            {property.locality}, {property.city}
          </span>
        </p>

        <div className="property-card__specs">
          {property.bedrooms > 0 && (
            <span className="spec-item tabular">
              <BedDouble size={15} aria-hidden="true" />
              {property.bedrooms} BHK
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="spec-item tabular">
              <Bath size={15} aria-hidden="true" />
              {property.bathrooms} Bath
            </span>
          )}
          <span className="spec-item tabular">
            <Maximize2 size={14} aria-hidden="true" />
            {formatArea(property.areaSqFt)}
          </span>
        </div>
      </div>

      <div className="property-card__footer">
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => onSelect(property)}
        >
          View Details
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="btn btn--primary btn--sm"
          onClick={() => onInquire(property)}
        >
          Book Visit
        </button>
      </div>
    </article>
  );
}
