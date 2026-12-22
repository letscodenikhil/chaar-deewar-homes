import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Home,
  Building2,
  Landmark,
  FileCheck2,
  CheckCircle2,
  Phone,
  Database,
} from 'lucide-react';
import { api } from '../api/client.js';
import PropertyCard from '../components/PropertyCard.jsx';
import { PROPERTY_TYPES } from '../utils/format.js';

export default function HomePage({ onSelectProperty, onOpenInquiry }) {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchForm, setSearchForm] = useState({
    q: '',
    purpose: 'sale',
    type: 'all',
    city: 'all',
  });

  useEffect(() => {
    let cancelled = false;
    api
      .getProperties({ featured: 'true', limit: 6 })
      .then((res) => {
        if (!cancelled) {
          setFeatured(res.items || []);
          setCities(res.facets?.cities || []);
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
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.q.trim()) params.set('q', searchForm.q.trim());
    if (searchForm.purpose && searchForm.purpose !== 'all') params.set('purpose', searchForm.purpose);
    if (searchForm.type && searchForm.type !== 'all') params.set('type', searchForm.type);
    if (searchForm.city && searchForm.city !== 'all') params.set('city', searchForm.city);
    navigate(`/listings${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <>
      {/* Hero with LCP image & integrated <search> */}
      <section className="hero" aria-label="Featured property showcase">
        <img
          src="/images/hero-villa.jpg"
          alt="Modern luxury sandstone villa with reflection pool at golden hour"
          className="hero__media"
          fetchPriority="high"
          width="1600"
          height="900"
        />
        <div className="hero__scrim" aria-hidden="true" />

        <div className="container hero__content">
          <span className="eyebrow eyebrow--light">RERA Registered Property Advisory</span>
          <h1 className="hero__headline">
            Curated homes &amp; <em>sound investments</em> across NCR &amp; Jaipur.
          </h1>
          <p className="hero__lead">
            Personal, transparent representation by Nikhil Sharma for luxury villas, boutique
            residences, commercial floor plates, and clear-title residential plots.
          </p>

          <div className="hero__actions">
            <Link to="/listings" className="btn btn--accent">
              Browse Properties
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => onOpenInquiry({ intent: 'sell' })}
            >
              Sell or List With Us
            </button>
          </div>

          <search aria-label="Quick property search">
            <form className="hero-search" onSubmit={handleSearch}>
              <div className="hero-search__field">
                <label htmlFor="hero-q" className="hero-search__label">
                  Locality or Keyword
                </label>
                <input
                  id="hero-q"
                  type="search"
                  className="hero-search__control"
                  placeholder="DLF Phase 1, Penthouse, Plot…"
                  value={searchForm.q}
                  onChange={(e) => setSearchForm({ ...searchForm, q: e.target.value })}
                />
              </div>

              <div className="hero-search__field">
                <label htmlFor="hero-purpose" className="hero-search__label">
                  Intent
                </label>
                <select
                  id="hero-purpose"
                  className="hero-search__control"
                  value={searchForm.purpose}
                  onChange={(e) => setSearchForm({ ...searchForm, purpose: e.target.value })}
                >
                  <option value="all">Buy or Rent</option>
                  <option value="sale">Buy</option>
                  <option value="rent">Rent / Lease</option>
                </select>
              </div>

              <div className="hero-search__field">
                <label htmlFor="hero-type" className="hero-search__label">
                  Property Type
                </label>
                <select
                  id="hero-type"
                  className="hero-search__control"
                  value={searchForm.type}
                  onChange={(e) => setSearchForm({ ...searchForm, type: e.target.value })}
                >
                  <option value="all">All Types</option>
                  {PROPERTY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="hero-search__field">
                <label htmlFor="hero-city" className="hero-search__label">
                  City
                </label>
                <select
                  id="hero-city"
                  className="hero-search__control"
                  value={searchForm.city}
                  onChange={(e) => setSearchForm({ ...searchForm, city: e.target.value })}
                >
                  <option value="all">All Cities</option>
                  {(cities.length ? cities : ['Gurugram', 'New Delhi', 'Noida', 'Jaipur']).map(
                    (c) => (
                      <option key={c} value={c}>{c}</option>
                    )
                  )}
                </select>
              </div>

              <button type="submit" className="btn btn--primary hero-search__submit">
                <Search size={17} aria-hidden="true" />
                Search
              </button>
            </form>
          </search>
        </div>
      </section>

      {/* Track Record Metrics */}
      <section className="metrics-bar" aria-label="Track record">
        <div className="container metrics-grid">
          <div className="metric">
            <span className="metric__value tabular">12+</span>
            <span className="metric__label">Years advising NCR &amp; Jaipur buyers</span>
          </div>
          <div className="metric">
            <span className="metric__value tabular">₹420 Cr+</span>
            <span className="metric__label">Total property value transacted</span>
          </div>
          <div className="metric">
            <span className="metric__value tabular">260+</span>
            <span className="metric__label">Families &amp; investors served</span>
          </div>
          <div className="metric">
            <span className="metric__value tabular">100%</span>
            <span className="metric__label">Title &amp; RERA verified mandates</span>
          </div>
        </div>
      </section>

      {/* Featured Properties from MongoDB Atlas */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">Signature Mandates</span>
              <h2 id="featured-heading" className="section-title">
                Featured Properties
              </h2>
              <p className="section-subtitle">
                Handpicked residences, Grade-A commercial floors, and freehold plots currently open
                for private viewing.
              </p>
            </div>
            <Link to="/listings" className="btn btn--outline">
              View All Listings
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="property-grid" aria-busy="true" aria-label="Loading featured properties">
              <div className="skeleton" />
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          ) : error ? (
            <div className="empty-state" role="status">
              <Database size={32} color="#b46532" style={{ marginInline: 'auto', marginBlockEnd: '0.75rem' }} aria-hidden="true" />
              <h3>Connect MongoDB Atlas to load live listings</h3>
              <p style={{ maxInlineSize: '36rem', marginInline: 'auto', marginBlockEnd: '1rem' }}>
                {error}
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                Add your Atlas connection string to <code>server/.env</code>, run{' '}
                <code>npm run seed</code>, and start the API with <code>npm run dev</code>.
              </p>
            </div>
          ) : featured.length === 0 ? (
            <div className="empty-state">
              <h3>No featured listings yet</h3>
              <p>Run <code>npm run seed</code> or add a featured listing from the Broker Dashboard.</p>
            </div>
          ) : (
            <div className="property-grid">
              {featured.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  onSelect={onSelectProperty}
                  onInquire={onOpenInquiry}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Advisory Services */}
      <section className="section section--warm" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">How We Help</span>
              <h2 id="services-heading" className="section-title">
                End-to-End Real Estate Advisory
              </h2>
              <p className="section-subtitle">
                From shortlisting neighborhoods to negotiating fair value and closing paperwork,
                every step is handled directly with discretion.
              </p>
            </div>
          </div>

          <div className="services-grid">
            <article className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                <Home size={22} />
              </span>
              <h3>Residential Buying</h3>
              <p>
                Verified villas, builder floors, penthouses, and boutique apartments matched to your
                family’s commute, lifestyle, and long-term appreciation.
              </p>
            </article>

            <article className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                <Building2 size={22} />
              </span>
              <h3>Commercial Leasing</h3>
              <p>
                Pre-leased retail showrooms, corner SCO plots, and Grade-A office suites vetted for
                strong footfall and dependable rental yields.
              </p>
            </article>

            <article className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                <Landmark size={22} />
              </span>
              <h3>Land &amp; Plots</h3>
              <p>
                Clear-title freehold plots inside gated townships across Gurugram, Noida Sector 150,
                and Vaishali Nagar with complete demarcation checks.
              </p>
            </article>

            <article className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                <FileCheck2 size={22} />
              </span>
              <h3>Legal &amp; Registry Support</h3>
              <p>
                Independent title chain verification, home-loan coordination with leading banks,
                stamp duty planning, and seamless registry execution.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Meet Nikhil Split Section */}
      <section className="section" aria-labelledby="about-heading">
        <div className="container about-split">
          <div className="about-split__portrait">
            <img
              src="/images/agent-nikhil.jpg"
              alt="Nikhil Sharma, Principal Property Advisor at Nikhil Estates"
              width="600"
              height="800"
              loading="lazy"
            />
            <div className="about-split__caption">
              <strong>Nikhil Sharma</strong>
              <span>Founder &amp; Principal Property Advisor</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">Direct Principal Representation</span>
            <h2 id="about-heading" className="section-title">
              “A property decision deserves honest pricing data, not sales pressure.”
            </h2>
            <p className="section-subtitle" style={{ marginBlockStart: '1rem' }}>
              Over the past twelve years, Nikhil has built Nikhil Estates on repeat referrals from
              families, founders, and NRI investors who value clean paperwork, realistic market
              comparables, and calm negotiation.
            </p>

            <div className="about-points">
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Direct owner-to-buyer negotiations with transparent brokerage</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Every listing physically inspected before going live</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Dedicated support for NRI power-of-attorney transactions</span>
              </div>
              <div className="about-point">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Post-sale assistance for leasing, interiors, and resale</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onOpenInquiry({ intent: 'consultation' })}
              >
                Talk to Nikhil
              </button>
              <Link to="/about" className="btn btn--outline">
                More About Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="section section--dark" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow eyebrow--light">Client Voices</span>
              <h2 id="testimonials-heading" className="section-title">
                Trusted by Families &amp; Investors
              </h2>
            </div>
          </div>

          <div className="testimonial-grid">
            <figure className="testimonial-card" style={{ margin: 0 }}>
              <blockquote>
                “Nikhil showed us four genuinely shortlisted homes instead of twenty random ones. We
                closed our DLF Phase 1 residence below asking with spotless paperwork.”
              </blockquote>
              <footer>
                <strong>Siddharth &amp; Meera Kapoor</strong>
                <span>Homebuyers · Gurugram</span>
              </footer>
            </figure>

            <figure className="testimonial-card" style={{ margin: 0 }}>
              <blockquote>
                “Managing a commercial lease remotely from Singapore felt daunting until Nikhil
                handled tenant vetting, negotiation, and registration end to end.”
              </blockquote>
              <footer>
                <strong>Priya Nair</strong>
                <span>NRI Investor · South Delhi</span>
              </footer>
            </figure>

            <figure className="testimonial-card" style={{ margin: 0 }}>
              <blockquote>
                “Sold our family plot in Vaishali Nagar in five weeks at fair market value. Clear
                communication on every offer and zero last-minute surprises.”
              </blockquote>
              <footer>
                <strong>Rajeshwar Choudhary</strong>
                <span>Seller · Jaipur</span>
              </footer>
            </figure>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" aria-label="Consultation call to action">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__copy">
              <span className="eyebrow">Ready to Move</span>
              <h2>Planning to buy, sell, or lease a property?</h2>
              <p>
                Share your budget and preferred neighborhood. Nikhil will send a curated shortlist
                or a realistic property valuation within 24 hours.
              </p>
            </div>
            <div className="cta-banner__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onOpenInquiry({ intent: 'consultation' })}
              >
                Request Callback
              </button>
              <a href="tel:+919811045210" className="btn btn--outline tabular">
                <Phone size={16} aria-hidden="true" />
                +91 98110 45210
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
