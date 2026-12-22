const PROPS_KEY = 'nikhil_estates_demo_properties_v1';
const INQUIRIES_KEY = 'nikhil_estates_demo_inquiries_v1';
const SAVED_KEY = 'nikhil_estates_saved_ids_v1';

export const DEMO_ADMIN = {
  id: 'demo-admin-nikhil',
  name: 'Nikhil Sharma',
  email: 'admin@nikhilestates.in',
  role: 'admin',
  phone: '+91 98110 45210',
};

const INITIAL_PROPERTIES = [
  {
    _id: 'prop-sandstone-villa',
    slug: 'the-sandstone-courtyard-villa',
    title: 'The Sandstone Courtyard Villa',
    purpose: 'sale',
    type: 'villa',
    status: 'available',
    price: 68500000,
    areaSqFt: 4850,
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    city: 'Gurugram',
    locality: 'DLF Phase 1',
    address: 'Block E, Near Arjun Marg, DLF Phase 1, Gurugram',
    description:
      'A serene architectural villa crafted in natural Dholpur sandstone and Burma teak. Designed around a double-height courtyard and reflection pool, the residence offers private guest quarters, a landscaped terrace lounge, Italian marble flooring, and full home automation.',
    features: [
      'Private Courtyard Pool',
      'Home Automation',
      'Italian Marble',
      'Servant Quarters',
      'Solar Backup',
      'EV Charging Bay',
      '24×7 Security',
    ],
    images: ['/images/hero-villa.jpg', '/images/prop-penthouse.jpg', '/images/prop-farmhouse.jpg'],
    featured: true,
    reraId: 'RC/REP/HARERA/GGM/2024/418',
    facing: 'North-East',
    possession: 'Ready to Move',
    views: 342,
    createdAt: '2026-12-18T10:00:00.000Z',
  },
  {
    _id: 'prop-skyline-penthouse',
    slug: 'skyline-travertine-penthouse',
    title: 'Skyline Travertine Penthouse',
    purpose: 'sale',
    type: 'penthouse',
    status: 'available',
    price: 49500000,
    areaSqFt: 3620,
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    city: 'Gurugram',
    locality: 'Golf Course Road',
    address: 'Sector 42, Golf Course Road, Gurugram',
    description:
      'Sun-drenched corner penthouse with wraparound floor-to-ceiling glazing framing Aravalli greens and city lights. Finished with honed travertine stone, a bespoke Poggenpohl kitchen, private lift lobby, and a 700 sq. ft. sky deck tailored for evening entertaining.',
    features: [
      'Private Lift Lobby',
      'Wraparound Terrace',
      'Concierge Desk',
      'Modular Kitchen',
      'Clubhouse & Spa',
      'VRV Air Conditioning',
    ],
    images: ['/images/prop-penthouse.jpg', '/images/hero-villa.jpg', '/images/prop-apartment.jpg'],
    featured: true,
    reraId: 'RC/REP/HARERA/GGM/2023/809',
    facing: 'East',
    possession: 'Ready to Move',
    views: 289,
    createdAt: '2026-12-16T09:30:00.000Z',
  },
  {
    _id: 'prop-aravalli-crest',
    slug: 'aravalli-crest-3bhk-residence',
    title: 'Aravalli Crest 3BHK Residence',
    purpose: 'sale',
    type: 'apartment',
    status: 'available',
    price: 23500000,
    areaSqFt: 2240,
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    city: 'Noida',
    locality: 'Sector 44',
    address: 'Tower B, Crest Residences, Sector 44, Noida',
    description:
      'Boutique low-density apartment featuring deep timber-louvered balconies, cross-ventilated bedrooms, and a spacious family lounge. Located minutes from the expressway with top international schools and wellness clubs nearby.',
    features: [
      'Low-Density Tower',
      'Deep Balcony Planters',
      'Olympic Lap Pool',
      'Basement Parking',
      'Kids Play Court',
      'Power Backup',
    ],
    images: ['/images/prop-apartment.jpg', '/images/prop-penthouse.jpg'],
    featured: true,
    reraId: 'UPRERAPRJ492018',
    facing: 'North',
    possession: 'Ready to Move',
    views: 215,
    createdAt: '2026-12-14T11:00:00.000Z',
  },
  {
    _id: 'prop-meridian-office',
    slug: 'meridian-glass-office-retail-suite',
    title: 'Meridian Glass Office & Retail Suite',
    purpose: 'rent',
    type: 'commercial',
    status: 'available',
    price: 275000,
    areaSqFt: 3100,
    bedrooms: 0,
    bathrooms: 3,
    parking: 4,
    city: 'Gurugram',
    locality: 'Cyberhub Corridor',
    address: 'Level 3, Meridian Plaza, DLF Phase 2, Gurugram',
    description:
      'Grade-A boutique commercial floor plate with dramatic double-height lobby access, vertical concrete sunshades, and unobstructed column-free interiors. Ideal for design studios, wealth advisory practices, or flagship showrooms.',
    features: [
      'Grade-A Glass Facade',
      'High-Speed Elevators',
      '100% Power Backup',
      'Visitor Plaza Parking',
      'Metro Connectivity',
      'Fire & Life Safety Certified',
    ],
    images: ['/images/prop-commercial.jpg', '/images/prop-penthouse.jpg'],
    featured: true,
    reraId: 'RC/REP/HARERA/GGM/2022/115',
    facing: 'West',
    possession: 'Immediate Lease',
    views: 178,
    createdAt: '2026-12-12T12:15:00.000Z',
  },
  {
    _id: 'prop-oakwood-plot',
    slug: 'oakwood-gated-residential-plot',
    title: 'Oakwood Gated Residential Plot',
    purpose: 'sale',
    type: 'plot',
    status: 'available',
    price: 18500000,
    areaSqFt: 2700,
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    city: 'Jaipur',
    locality: 'Vaishali Nagar West',
    address: 'Plot 24, Avenue Greens, Vaishali Nagar West, Jaipur',
    description:
      'Clear-title, east-facing freehold plot (300 sq. yds.) nestled along a quiet 60-ft tree-lined avenue inside a gated township. Underground utilities, boundary walls, rainwater harvesting, and park-facing frontage are already complete.',
    features: [
      'Freehold Clear Title',
      'Park-Facing Corner',
      '60-ft Avenue Road',
      'Underground Utilities',
      'Gated Perimeter',
      'Loan Approved',
    ],
    images: ['/images/prop-plot.jpg'],
    featured: true,
    reraId: 'RAJ/P/2024/2891',
    facing: 'East',
    possession: 'Immediate Registry',
    views: 164,
    createdAt: '2026-12-10T08:45:00.000Z',
  },
  {
    _id: 'prop-banyan-farmhouse',
    slug: 'banyan-grove-weekend-farmhouse',
    title: 'Banyan Grove Weekend Farmhouse',
    purpose: 'sale',
    type: 'farmhouse',
    status: 'available',
    price: 82000000,
    areaSqFt: 10890,
    bedrooms: 4,
    bathrooms: 5,
    parking: 6,
    city: 'New Delhi',
    locality: 'Chhatarpur Farms',
    address: 'Green Lane, Chhatarpur Enclave, South Delhi',
    description:
      'A tranquil retreat on a lush quarter-acre parcel framed by mature palms and manicured lawns. Features a temperature-controlled infinity pool, shaded teakwood pergola deck, outdoor bar pavilion, and a light-filled single-level residence.',
    features: [
      'Infinity Swimming Pool',
      'Timber Pergola Deck',
      'Landscaped Lawn',
      'Staff Cottages',
      'Organic Kitchen Garden',
      'Private Driveway',
    ],
    images: ['/images/prop-farmhouse.jpg', '/images/hero-villa.jpg'],
    featured: true,
    reraId: 'DL/EST/2024/092',
    facing: 'North-East',
    possession: 'Ready to Move',
    views: 412,
    createdAt: '2026-12-08T15:00:00.000Z',
  },
  {
    _id: 'prop-south-park-flat',
    slug: 'south-park-furnished-3bhk-flat',
    title: 'South Park Furnished 3BHK Flat',
    purpose: 'rent',
    type: 'apartment',
    status: 'available',
    price: 95000,
    areaSqFt: 1980,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    city: 'New Delhi',
    locality: 'Panchsheel Park',
    address: 'Second Floor, South Block, Panchsheel Park, New Delhi',
    description:
      'Freshly renovated builder floor with private lift access, warm hardwood finishes, sunlit living-dining room, and dedicated study nook. Ideal for diplomats, corporate executives, and growing families seeking a peaceful tree-lined street.',
    features: [
      'Fully Furnished',
      'Dedicated Lift',
      'Split ACs Installed',
      'Modular Kitchen',
      'Gated Lane Security',
      'Pet Friendly',
    ],
    images: ['/images/prop-apartment.jpg', '/images/prop-penthouse.jpg'],
    featured: false,
    reraId: 'DL/RNT/2025/214',
    facing: 'South-East',
    possession: 'Available Immediately',
    views: 129,
    createdAt: '2026-12-05T10:20:00.000Z',
  },
  {
    _id: 'prop-heritage-showroom',
    slug: 'heritage-boulevard-showroom-space',
    title: 'Heritage Boulevard Showroom Space',
    purpose: 'sale',
    type: 'commercial',
    status: 'under_offer',
    price: 39000000,
    areaSqFt: 2450,
    bedrooms: 0,
    bathrooms: 2,
    parking: 3,
    city: 'Jaipur',
    locality: 'C-Scheme',
    address: 'Ground Floor, Bhagwan Das Road, C-Scheme, Jaipur',
    description:
      "High-visibility corner retail showroom with wide stone frontage and generous ceiling height in Jaipur's premier commercial address. Strong rental yield history with blue-chip tenant demand.",
    features: [
      'Main Road Frontage',
      'Double-Height Glass',
      'High Rental Yield',
      'Dedicated Washrooms',
      'Power Backup',
    ],
    images: ['/images/prop-commercial.jpg'],
    featured: false,
    reraId: 'RAJ/C/2023/1744',
    facing: 'North',
    possession: 'Ready to Move',
    views: 97,
    createdAt: '2026-12-03T11:40:00.000Z',
  },
  {
    _id: 'prop-saffron-plot',
    slug: 'saffron-meadow-villa-plot',
    title: 'Saffron Meadow Villa Plot',
    purpose: 'sale',
    type: 'plot',
    status: 'available',
    price: 12800000,
    areaSqFt: 1800,
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    city: 'Noida',
    locality: 'Sector 150',
    address: 'Pocket C, Sports City Greens, Sector 150, Noida',
    description:
      "Well-proportioned 200 sq. yd. plot located inside Noida's greenest residential sector. Surrounded by jogging trails, golf greens, and upcoming airport expressway connectivity for strong capital appreciation.",
    features: [
      'Green Belt Vicinity',
      'Expressway Access',
      'Bank Loan Ready',
      'Wide Internal Roads',
      'Stormwater Drainage',
    ],
    images: ['/images/prop-plot.jpg'],
    featured: false,
    reraId: 'UPRERAPRJ774122',
    facing: 'North-West',
    possession: 'Immediate Registry',
    views: 118,
    createdAt: '2026-12-01T14:00:00.000Z',
  },
];

const INITIAL_INQUIRIES = [
  {
    _id: 'inq-1',
    name: 'Rohan Malhotra',
    email: 'rohan.malhotra@example.com',
    phone: '+91 98102 33412',
    intent: 'site_visit',
    property: 'prop-sandstone-villa',
    propertyTitle: 'The Sandstone Courtyard Villa',
    preferredDate: '2026-12-27',
    budget: '₹6.5 Cr – ₹7.2 Cr',
    message: 'Would like to schedule a private family walkthrough of the courtyard villa this Saturday morning.',
    status: 'scheduled',
    notes: 'Confirmed for 11:00 AM with owner representative.',
    createdAt: '2026-12-21T09:15:00.000Z',
  },
  {
    _id: 'inq-2',
    name: 'Ananya Verma',
    email: 'ananya.verma@example.com',
    phone: '+91 98711 50821',
    intent: 'buy',
    property: 'prop-skyline-penthouse',
    propertyTitle: 'Skyline Travertine Penthouse',
    preferredDate: '2026-12-29',
    budget: '₹4.5 Cr – ₹5.0 Cr',
    message: 'Looking for a ready-to-move 4BHK penthouse near Golf Course Road with home-loan pre-approval guidance.',
    status: 'new',
    notes: '',
    createdAt: '2026-12-20T16:40:00.000Z',
  },
  {
    _id: 'inq-3',
    name: 'Vikramaditya Singh',
    email: 'vikram.singh@example.com',
    phone: '+91 99280 71204',
    intent: 'sell',
    property: null,
    propertyTitle: '',
    preferredDate: '',
    budget: '₹3.2 Cr expected',
    message: 'I own a 300 sq. yd. corner plot in Vaishali Nagar and would like Nikhil to evaluate and list it exclusively.',
    status: 'contacted',
    notes: 'Requested copy of registry and site photographs.',
    createdAt: '2026-12-19T12:10:00.000Z',
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota/private mode errors
  }
}

function loadProperties() {
  const stored = readJson(PROPS_KEY, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  writeJson(PROPS_KEY, INITIAL_PROPERTIES);
  return [...INITIAL_PROPERTIES];
}

function loadInquiries() {
  const stored = readJson(INQUIRIES_KEY, null);
  if (Array.isArray(stored)) return stored;
  writeJson(INQUIRIES_KEY, INITIAL_INQUIRIES);
  return [...INITIAL_INQUIRIES];
}

function makeSlug(title) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 80) +
    '-' +
    Math.random().toString(36).slice(2, 6)
  );
}

export function getSavedPropertyIds() {
  const ids = readJson(SAVED_KEY, []);
  return Array.isArray(ids) ? ids : [];
}

export function saveSavedPropertyIds(ids) {
  writeJson(SAVED_KEY, ids);
}

export function resetDemoData() {
  writeJson(PROPS_KEY, INITIAL_PROPERTIES);
  writeJson(INQUIRIES_KEY, INITIAL_INQUIRIES);
  return {
    properties: [...INITIAL_PROPERTIES],
    inquiries: [...INITIAL_INQUIRIES],
  };
}

export const demoApi = {
  async health() {
    return { status: 'ok', mode: 'demo', database: 'localStorage' };
  },

  async getProperties(params = {}) {
    let list = loadProperties();
    const allCities = Array.from(new Set(list.map((p) => p.city))).sort();

    if (params.purpose && params.purpose !== 'all') {
      list = list.filter((p) => p.purpose === params.purpose);
    }
    if (params.type && params.type !== 'all') {
      list = list.filter((p) => p.type === params.type);
    }
    if (params.status && params.status !== 'all') {
      list = list.filter((p) => p.status === params.status);
    }
    if (params.city && params.city !== 'all') {
      const target = String(params.city).toLowerCase();
      list = list.filter((p) => p.city.toLowerCase() === target);
    }
    if (params.bhk && params.bhk !== 'all') {
      const bhkNum = Number(params.bhk);
      if (Number.isFinite(bhkNum) && bhkNum > 0) {
        list = list.filter((p) => (bhkNum >= 4 ? p.bedrooms >= 4 : p.bedrooms === bhkNum));
      }
    }
    if (params.featured === 'true') {
      list = list.filter((p) => p.featured);
    }
    if (params.ids) {
      const idSet = new Set(String(params.ids).split(',').filter(Boolean));
      list = list.filter((p) => idSet.has(p._id));
    }
    if (params.q && String(params.q).trim()) {
      const term = String(params.q).trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.locality.toLowerCase().includes(term) ||
          p.city.toLowerCase().includes(term) ||
          p.address.toLowerCase().includes(term) ||
          p.type.toLowerCase().includes(term) ||
          (p.features || []).some((f) => f.toLowerCase().includes(term))
      );
    }

    const sort = params.sort || 'newest';
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'area_desc':
          return b.areaSqFt - a.areaSqFt;
        case 'popular':
          return (b.views || 0) - (a.views || 0);
        default:
          if (Boolean(b.featured) !== Boolean(a.featured)) {
            return b.featured ? 1 : -1;
          }
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    const total = list.length;
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(params.limit) || 12));
    const start = (page - 1) * limit;
    const items = list.slice(start, start + limit);

    return {
      items,
      pagination: {
        total,
        page,
        limit,
        pages: Math.max(1, Math.ceil(total / limit)),
      },
      facets: { cities: allCities },
    };
  },

  async getProperty(idOrSlug) {
    const list = loadProperties();
    const idx = list.findIndex((p) => p._id === idOrSlug || p.slug === idOrSlug);
    if (idx === -1) throw new Error('Property listing not found.');
    const updated = { ...list[idx], views: (list[idx].views || 0) + 1 };
    list[idx] = updated;
    writeJson(PROPS_KEY, list);
    return { property: updated };
  },

  async getStats() {
    const props = loadProperties();
    const inquiries = loadInquiries();
    return {
      stats: {
        totalProperties: props.length,
        availableProperties: props.filter((p) => p.status === 'available').length,
        saleCount: props.filter((p) => p.purpose === 'sale').length,
        rentCount: props.filter((p) => p.purpose === 'rent').length,
        soldOrRentedCount: props.filter((p) => p.status === 'sold' || p.status === 'rented').length,
        totalInquiries: inquiries.length,
        newInquiries: inquiries.filter((i) => i.status === 'new').length,
        totalViews: props.reduce((sum, p) => sum + (p.views || 0), 0),
      },
    };
  },

  async createProperty(payload) {
    const list = loadProperties();
    const newProp = {
      ...payload,
      _id: `prop-${Date.now()}`,
      slug: makeSlug(payload.title || 'property'),
      images: payload.images?.length ? payload.images : ['/images/prop-apartment.jpg'],
      views: 0,
      createdAt: new Date().toISOString(),
    };
    const next = [newProp, ...list];
    writeJson(PROPS_KEY, next);
    return { property: newProp };
  },

  async updateProperty(id, payload) {
    const list = loadProperties();
    const idx = list.findIndex((p) => p._id === id);
    if (idx === -1) throw new Error('Property listing not found.');
    const updated = { ...list[idx], ...payload };
    list[idx] = updated;
    writeJson(PROPS_KEY, list);
    return { property: updated };
  },

  async deleteProperty(id) {
    const list = loadProperties();
    const next = list.filter((p) => p._id !== id);
    writeJson(PROPS_KEY, next);
    return { message: 'Property listing removed.', id };
  },

  async submitInquiry(payload) {
    if (payload.website && payload.website.trim().length > 0) {
      return { message: 'Thank you. Nikhil will get back to you shortly.' };
    }
    const list = loadInquiries();
    const newInquiry = {
      _id: `inq-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      intent: payload.intent || 'consultation',
      property: payload.property || null,
      propertyTitle: payload.propertyTitle || '',
      preferredDate: payload.preferredDate || '',
      budget: payload.budget || '',
      message: payload.message,
      status: 'new',
      notes: '',
      createdAt: new Date().toISOString(),
    };
    writeJson(INQUIRIES_KEY, [newInquiry, ...list]);
    return {
      message: 'Thank you! Your inquiry has been received. Nikhil will contact you within 2 business hours.',
      inquiry: newInquiry,
    };
  },

  async getInquiries(status) {
    let list = loadInquiries();
    if (status && status !== 'all') {
      list = list.filter((i) => i.status === status);
    }
    return { items: list };
  },

  async updateInquiry(id, payload) {
    const list = loadInquiries();
    const idx = list.findIndex((i) => i._id === id);
    if (idx === -1) throw new Error('Inquiry not found.');
    const updated = { ...list[idx], ...payload };
    list[idx] = updated;
    writeJson(INQUIRIES_KEY, list);
    return { inquiry: updated };
  },

  async deleteInquiry(id) {
    const list = loadInquiries();
    writeJson(
      INQUIRIES_KEY,
      list.filter((i) => i._id !== id)
    );
    return { message: 'Inquiry deleted.', id };
  },

  async login() {
    return {
      token: 'demo-session-token',
      user: DEMO_ADMIN,
    };
  },

  async me() {
    return { user: DEMO_ADMIN };
  },
};
