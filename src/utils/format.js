export function formatPriceINR(amount, purpose = 'sale') {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return 'Price on request';

  if (purpose === 'rent') {
    return `₹${num.toLocaleString('en-IN')}/mo`;
  }

  if (num >= 10_000_000) {
    const cr = num / 10_000_000;
    return `₹${cr >= 10 ? cr.toFixed(1) : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }

  if (num >= 100_000) {
    const lakh = num / 100_000;
    return `₹${lakh.toFixed(1).replace(/\.0$/, '')} L`;
  }

  return `₹${num.toLocaleString('en-IN')}`;
}

export function formatArea(sqFt) {
  const num = Number(sqFt);
  if (!Number.isFinite(num) || num <= 0) return '—';
  return `${num.toLocaleString('en-IN')} sq. ft.`;
}

export function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const PROPERTY_TYPES = [
  { value: 'villa', label: 'Villa' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'plot', label: 'Plot / Land' },
  { value: 'farmhouse', label: 'Farmhouse' },
];

export const STATUS_LABELS = {
  available: 'Available',
  under_offer: 'Under Offer',
  sold: 'Sold',
  rented: 'Rented',
};

export const INQUIRY_STATUS_LABELS = {
  new: 'New Lead',
  contacted: 'Contacted',
  scheduled: 'Visit Scheduled',
  closed: 'Closed',
};

export const INTENT_LABELS = {
  buy: 'Buy Property',
  rent: 'Rent / Lease',
  sell: 'Sell Property',
  consultation: 'General Advisory',
  site_visit: 'Private Site Visit',
};

export const IMAGE_PRESETS = [
  { label: 'Luxury Villa Courtyard', url: '/images/hero-villa.jpg' },
  { label: 'Penthouse Living Room', url: '/images/prop-penthouse.jpg' },
  { label: 'Boutique Apartment Tower', url: '/images/prop-apartment.jpg' },
  { label: 'Commercial Glass Plaza', url: '/images/prop-commercial.jpg' },
  { label: 'Gated Residential Plot', url: '/images/prop-plot.jpg' },
  { label: 'Weekend Farmhouse Pool', url: '/images/prop-farmhouse.jpg' },
];
