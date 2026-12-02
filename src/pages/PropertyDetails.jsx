import { useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addWishlist, removeWishlist } from "../features/wishlistSlice";
import { getProperties } from "../data/propertyStore";
import { formatPrice, onImgError } from "../utils/format";
import PropertyCard from "../components/PropertyCard";

const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("details");
  const [showVisitForm, setShowVisitForm] = useState(Boolean(location.state?.openVisit));

  const today = new Date().toISOString().split("T")[0];
  const [visit, setVisit] = useState({
    phone: "",
    date: today,
    time: TIME_SLOTS[0],
    note: ""
  });

  const wishlist = useSelector((state) => state.wishlist || []);
  const properties = getProperties();
  const property = properties.find((item) => String(item.id) === id);

  if (!property) {
    return (
      <div className="empty-cart-card" style={{ margin: "60px auto" }}>
        <h2>Property Not Found</h2>
        <p>This property does not exist or has been removed.</p>
        <Link to="/properties" className="shop-now-btn">Back to Listings</Link>
      </div>
    );
  }

  const isSaved = wishlist.some((item) => item.id === property.id);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const related = properties
    .filter((item) => item.category === property.category && item.id !== property.id)
    .slice(0, 4);

  function handleSaveToggle() {
    if (isSaved) {
      dispatch(removeWishlist(property.id));
    } else {
      dispatch(addWishlist(property));
      alert(`"${property.name}" saved to your list! ❤️`);
    }
  }

  function handleVisitToggle() {
    if (!isLoggedIn) {
      alert("Please log in to book a site visit.");
      navigate("/login", {
        state: {
          from: { pathname: `/properties/${property.id}`, state: { openVisit: true } }
        }
      });
      return;
    }
    setShowVisitForm((open) => !open);
  }

  function handleVisitChange(e) {
    setVisit({ ...visit, [e.target.name]: e.target.value });
  }

  function handleVisitSubmit(e) {
    e.preventDefault();

    const visits = JSON.parse(localStorage.getItem("visits") || "[]");

    const taken = visits.some(
      (v) =>
        v.propertyId === property.id &&
        v.date === visit.date &&
        v.time === visit.time &&
        v.status !== "Cancelled"
    );

    if (taken) {
      alert("That slot is already booked for this property. Please choose another time.");
      return;
    }

    visits.push({
      id: visits.reduce((max, v) => Math.max(max, v.id || 0), 0) + 1,
      propertyId: property.id,
      propertyName: property.name,
      image: property.image,
      location: `${property.location}, ${property.city}`,
      userEmail: localStorage.getItem("userEmail"),
      userName: localStorage.getItem("userName") || "Visitor",
      ...visit,
      status: "Scheduled"
    });

    localStorage.setItem("visits", JSON.stringify(visits));
    alert("Site visit booked successfully! 📅");
    navigate("/visits");
  }

  return (
    <div className="product-details-container">
      <nav className="details-breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/properties">Properties</Link>
        <span>/</span>
        <Link to={`/properties?category=${property.category}`}>{property.category}</Link>
        <span>/</span>
        <span className="current-crumb">{property.name}</span>
      </nav>

      <div className="product-details-main-card">
        <div className="details-image-gallery">
          <div className="main-image-display">
            <img src={property.image} alt={property.name} onError={onImgError} />
            {property.badge && <span className="details-badge-pill">{property.badge}</span>}
            <span className="details-discount-tag">
              {property.listingType === "Rent" ? "FOR RENT" : "FOR SALE"}
            </span>
          </div>
        </div>

        <div className="details-content-column">
          <div className="details-brand-rating-row">
            <span className="details-brand-badge">{property.builder}</span>
            <span className="details-rating-badge">
              ⭐ {property.rating || 4.5} ({property.reviewsCount || 0} reviews)
            </span>
          </div>

          <h1 className="details-product-title">{property.name}</h1>

          <p className="details-short-desc">
            📍 {property.location}, {property.city}
          </p>

          <div className="details-pricing-block">
            <span className="details-final-price">
              {formatPrice(property.price, property.listingType)}
            </span>
            <span className="details-tax-note">
              {property.listingType === "Rent" ? "Monthly rent, excluding maintenance" : "Registration and taxes extra"}
            </span>
          </div>

          <div className="details-stock-status">
            {property.units > 0 ? (
              <span className="stock-in">
                🟢 Available ({property.units} {property.units === 1 ? "unit" : "units"})
              </span>
            ) : (
              <span className="stock-out">🔴 Not Available</span>
            )}
          </div>

          <p className="details-short-desc">{property.description}</p>

          <div className="details-cta-actions">
            <button type="button" className="details-cart-cta" onClick={handleVisitToggle}>
              📅 {showVisitForm ? "Hide Visit Form" : "Book Site Visit"}
            </button>

            <button
              type="button"
              className={`details-wishlist-cta ${isSaved ? "active" : ""}`}
              onClick={handleSaveToggle}
            >
              {isSaved ? "❤️ Saved" : "🤍 Save Property"}
            </button>
          </div>

          {showVisitForm && (
            <div className="form-container" style={{ margin: "20px 0 0" }}>
              <h2>Book a Site Visit</h2>
              <form onSubmit={handleVisitSubmit}>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={visit.phone}
                  onChange={handleVisitChange}
                  pattern="[0-9+ ]{10,15}"
                  title="Enter a valid phone number"
                  required
                />
                <input
                  type="date"
                  name="date"
                  min={today}
                  value={visit.date}
                  onChange={handleVisitChange}
                  required
                />
                <select name="time" value={visit.time} onChange={handleVisitChange}>
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <textarea
                  name="note"
                  placeholder="Anything we should know? (optional)"
                  value={visit.note}
                  onChange={handleVisitChange}
                />
                <button type="submit" className="submit-btn">Confirm Visit</button>
              </form>
            </div>
          )}

          <div className="details-tabs-container">
            <div className="tabs-header">
              <button
                type="button"
                className={`tab-btn ${activeTab === "details" ? "active" : ""}`}
                onClick={() => setActiveTab("details")}
              >
                Amenities
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "specs" ? "active" : ""}`}
                onClick={() => setActiveTab("specs")}
              >
                Specifications
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "visit" ? "active" : ""}`}
                onClick={() => setActiveTab("visit")}
              >
                Visit & Terms
              </button>
            </div>

            <div className="tabs-content-body">
              {activeTab === "details" && (
                <div>
                  <p>{property.description}</p>
                  <ul className="details-bullets">
                    {(property.amenities || []).length > 0 ? (
                      property.amenities.map((a) => <li key={a}>{a}</li>)
                    ) : (
                      <li>No amenities listed</li>
                    )}
                  </ul>
                </div>
              )}

              {activeTab === "specs" && (
                <div className="specs-table">
                  <div className="spec-row"><span>Builder / Owner</span><strong>{property.builder}</strong></div>
                  <div className="spec-row"><span>Category</span><strong>{property.category}</strong></div>
                  <div className="spec-row"><span>Type</span><strong>{property.type}</strong></div>
                  <div className="spec-row"><span>Listing</span><strong>{property.listingType === "Rent" ? "For Rent" : "For Sale"}</strong></div>
                  <div className="spec-row"><span>Area</span><strong>{property.area ? `${Number(property.area).toLocaleString("en-IN")} sq ft` : "—"}</strong></div>
                  <div className="spec-row"><span>Bedrooms</span><strong>{property.bedrooms || "—"}</strong></div>
                  <div className="spec-row"><span>Bathrooms</span><strong>{property.bathrooms || "—"}</strong></div>
                  <div className="spec-row"><span>Furnishing</span><strong>{property.furnishing || "—"}</strong></div>
                </div>
              )}

              {activeTab === "visit" && (
                <div>
                  <p>📅 <strong>Site visits:</strong> Book a slot between 10 AM and 5 PM. Our team will confirm by phone.</p>
                  <p>📄 <strong>Documents:</strong> Carry a valid photo ID for the visit.</p>
                  <p>🔄 <strong>Changes:</strong> You can cancel a visit any time from the Site Visits page.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-products-section">
          <div className="section-header-centered">
            <span className="section-subtitle">Keep Exploring</span>
            <h2 className="section-title">Similar Properties</h2>
          </div>

          <div className="products-grid">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default PropertyDetails;
