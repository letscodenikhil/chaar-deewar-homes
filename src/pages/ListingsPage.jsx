import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RotateCcw, Heart } from 'lucide-react';
import { api } from '../api/client.js';
import { useSaved } from '../context/SavedContext.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import { PROPERTY_TYPES } from '../utils/format.js';

export default function ListingsPage({ onSelectProperty, onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedIds, count: savedCount } = useSaved();
  const showingSaved = searchParams.get('saved') === 'true';

  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    purpose: searchParams.get('purpose') || 'all',
    type: searchParams.get('type') || 'all',
    city: searchParams.get('city') || 'all',
    bhk: searchParams.get('bhk') || 'all',
    sort: searchParams.get('sort') || 'newest',
  });

  const [items, setItems] = useState([]);
  const [cities, setCities] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const params = {
      q: searchParams.get('q') || '',
      purpose: searchParams.get('purpose') || 'all',
      type: searchParams.get('type') || 'all',
      city: searchParams.get('city') || 'all',
      bhk: searchParams.get('bhk') || 'all',
      sort: searchParams.get('sort') || 'newest',
      page: searchParams.get('page') || 1,
      limit: 12,
    };

    if (showingSaved) {
      if (savedIds.length === 0) {
        setItems([]);
        setPagination({ total: 0, page: 1, pages: 1 });
        setLoading(false);
        return;
      }
      params.ids = savedIds.join(',');
    }

    api
      .getProperties(params)
      .then((res) => {
        if (!cancelled) {
          setItems(res.items || []);
          setCities(res.facets?.cities || []);
          setPagination(res.pagination || { total: 0, page: 1, pages: 1 });
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [searchParams, showingSaved, savedIds]);

  const applyFilters = (next) => {
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v && v !== 'all' && !(k === 'sort' && v === 'newest')) {
        params.set(k, v);
      }
    });
    setSearchParams(params);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    applyFilters(filters);
  };

  const handleReset = () => {
    const empty = { q: '', purpose: 'all', type: 'all', city: 'all', bhk: 'all', sort: 'newest' };
    setFilters(empty);
    setSearchParams(new URLSearchParams());
  };

  const changePurposePill = (purpose) => {
    const next = { ...filters, purpose };
    setFilters(next);
    applyFilters(next);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">Verified Portfolio</span>
          <h1>Explore All Properties</h1>
          <p>
            Browse curated residences, commercial spaces, and freehold plots. Filter by city,
            intent, property type, or shortlist your favorites for comparison.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container">
          <search aria-label="Filter properties">
            <form className="filter-panel" onSubmit={handleSubmit}>
              <div className="filter-grid">
                <div className="field">
                  <label htmlFor="filter-q">Keyword or locality</label>
                  <input
                    id="filter-q"
                    type="search"
                    placeholder="Sector 42, Villa, Pool…"
                    value={filters.q}
                    onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="filter-city">City</label>
                  <select
                    id="filter-city"
                    value={filters.city}
                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                  >
                    <option value="all">All Cities</option>
                    {(cities.length ? cities : ['Gurugram', 'New Delhi', 'Noida', 'Jaipur']).map(
                      (c) => (
                        <option key={c} value={c}>{c}</option>
                      )
                    )}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="filter-type">Type</label>
                  <select
                    id="filter-type"
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  >
                    <option value="all">All Types</option>
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="filter-bhk">Bedrooms</label>
                  <select
                    id="filter-bhk"
                    value={filters.bhk}
                    onChange={(e) => setFilters({ ...filters, bhk: e.target.value })}
                  >
                    <option value="all">Any</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4+ BHK</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="filter-sort">Sort by</label>
                  <select
                    id="filter-sort"
                    value={filters.sort}
                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  >
                    <option value="newest">Featured &amp; Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="area_desc">Largest Area</option>
                    <option value="popular">Most Viewed</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="submit" className="btn btn--primary" style={{ minBlockSize: 46 }}>
                    <Search size={16} aria-hidden="true" />
                    Apply
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    title="Reset filters"
                    aria-label="Reset all filters"
                    onClick={handleReset}
                    style={{ inlineSize: 46, blockSize: 46 }}
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          </search>

          <div className="toolbar-row">
            <div className="pill-group" role="group" aria-label="Filter by sale or rent">
              {[
                { value: 'all', label: 'All Listings' },
                { value: 'sale', label: 'For Sale' },
                { value: 'rent', label: 'For Rent' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`pill ${!showingSaved && filters.purpose === opt.value ? 'active' : ''}`}
                  onClick={() => changePurposePill(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                className={`pill ${showingSaved ? 'active' : ''}`}
                onClick={() => {
                  const next = new URLSearchParams();
                  if (!showingSaved) next.set('saved', 'true');
                  setSearchParams(next);
                }}
              >
                <Heart
                  size={13}
                  fill={showingSaved ? 'currentColor' : 'none'}
                  style={{ display: 'inline', marginInlineEnd: 5, verticalAlign: -2 }}
                  aria-hidden="true"
                />
                Saved ({savedCount})
              </button>
            </div>
            <span className="tabular">
              {loading ? 'Loading listings…' : `${pagination.total} properties found`}
            </span>
          </div>

          {loading ? (
            <div className="property-grid" aria-busy="true">
              <div className="skeleton" />
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          ) : error ? (
            <div className="empty-state" role="status">
              <h3>Unable to fetch properties</h3>
              <p style={{ maxInlineSize: '36rem', marginInline: 'auto' }}>{error}</p>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <h3>{showingSaved ? 'No saved properties yet' : 'No properties match your filters'}</h3>
              <p style={{ marginBlockEnd: '1.1rem' }}>
                {showingSaved
                  ? 'Tap the heart icon on any listing to shortlist properties here.'
                  : 'Try broadening your city, property type, or search keywords.'}
              </p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                {showingSaved ? 'Browse All Listings' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="property-grid">
              {items.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  onSelect={onSelectProperty}
                  onInquire={onOpenInquiry}
                />
              ))}
            </div>
          )}

          {pagination.pages > 1 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.5rem',
                marginBlockStart: '2.5rem',
              }}
            >
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  className={`pill ${pagination.page === pageNum ? 'active' : ''}`}
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set('page', String(pageNum));
                    setSearchParams(next);
                  }}
                >
                  {pageNum}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
