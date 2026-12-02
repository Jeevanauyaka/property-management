import { Link, useNavigate } from "react-router-dom";
import PropertyCard from "../components/PropertyCard.jsx";
import { getProperties } from "../data/propertyStore";

const categories = [
  {
    name: "Apartment",
    label: "Apartments",
    tagline: "Studios, 1 BHK to 3 BHK",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Villa",
    label: "Villas",
    tagline: "Independent homes & duplexes",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Plot",
    label: "Plots",
    tagline: "Residential & commercial land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Commercial",
    label: "Commercial",
    tagline: "Offices, shops & showrooms",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
  }
];

function Home() {
  const navigate = useNavigate();
  const all = getProperties();
  const total = all.length;
  const featured = all.slice(0, 8);

  return (
    <div className="home-page-container">
      <div className="home-top-announcement">
        <span>🏠 <strong>New:</strong> Book a free site visit online, pick your date and time slot in seconds</span>
      </div>

      <section className="hero-banner-section">
        <div className="hero-overlay-backdrop"></div>
        <div className="hero-content">
          <span className="hero-pill-tag">🔑 Buy · Rent · Manage</span>
          <h1 className="hero-headline">
            Find The Right Property, <br />
            <span>Manage It With Ease</span>
          </h1>
          <p className="hero-subtext">
            Browse apartments, villas, plots and commercial spaces for sale or rent. Save your shortlist, book site visits and let admins manage every listing from one place.
          </p>

          <div className="hero-cta-group">
            <Link to="/properties" className="hero-primary-cta">
              Explore Properties 🏘️
            </Link>
            <button onClick={() => navigate("/properties?listing=Rent")} className="hero-secondary-cta">
              Properties For Rent →
            </button>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <strong>{total}</strong>
              <span>Active Listings</span>
            </div>
            <div className="hero-stat-item">
              <strong>5</strong>
              <span>Property Types</span>
            </div>
            <div className="hero-stat-item">
              <strong>Free</strong>
              <span>Site Visits</span>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-showcase-section">
        <div className="section-header-centered">
          <span className="section-subtitle">Property Types</span>
          <h2 className="section-title">Browse By Category</h2>
          <p className="section-desc">Pick the kind of space you are looking for</p>
        </div>

        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => navigate(`/properties?category=${cat.name}`)}
            >
              <img src={cat.image} alt={cat.label} className="category-card-image" />
              <div className="category-card-overlay">
                <h3>{cat.label}</h3>
                <p>{cat.tagline}</p>
                <span className="cat-explore-btn">View Listings →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="trending-products-section">
        <div className="trending-header-bar">
          <div>
            <span className="section-subtitle">Featured</span>
            <h2 className="section-title">Latest Listings</h2>
            <p className="section-desc">Hand-picked properties available right now</p>
          </div>
          <Link to="/properties" className="view-all-link">
            View All Properties ({total}) →
          </Link>
        </div>

        <div className="products-grid">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="promo-banner-section">
        <div className="promo-banner-content">
          <span className="promo-badge">SITE VISITS</span>
          <h2>See It Before You Decide</h2>
          <p>
            Choose any property, pick a date and a time slot, and our team will be there to show you around. You can reschedule or cancel anytime from your Site Visits page.
          </p>
          <Link to="/properties" className="promo-cta-btn">
            Find A Property To Visit
          </Link>
        </div>
      </section>

      <section className="why-us-section">
        <div className="section-header-centered">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">Property Management, Simplified</h2>
        </div>

        <div className="perks-four-grid">
          <div className="perk-box">
            <div className="perk-circle-icon">✅</div>
            <h3>Verified Listings</h3>
            <p>Each listing shows builder, area, furnishing and amenities, so you know what you are getting.</p>
          </div>

          <div className="perk-box">
            <div className="perk-circle-icon">🔍</div>
            <h3>Smart Search & Filters</h3>
            <p>Search by locality or city and filter by type, sale or rent, and budget.</p>
          </div>

          <div className="perk-box">
            <div className="perk-circle-icon">📅</div>
            <h3>Easy Site Visits</h3>
            <p>Book a visit slot online and keep track of every visit in one place.</p>
          </div>

          <div className="perk-box">
            <div className="perk-circle-icon">🛠️</div>
            <h3>Admin Control</h3>
            <p>Admins can add, edit and remove listings and manage all visit requests.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
