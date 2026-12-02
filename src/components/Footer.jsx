import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-banner">
        <div className="footer-perk-item">
          <span className="perk-icon">✅</span>
          <div>
            <h4>Verified Listings</h4>
            <p>Every property is checked by our team</p>
          </div>
        </div>

        <div className="footer-perk-item">
          <span className="perk-icon">📅</span>
          <div>
            <h4>Free Site Visits</h4>
            <p>Book a visit slot in a few clicks</p>
          </div>
        </div>

        <div className="footer-perk-item">
          <span className="perk-icon">💰</span>
          <div>
            <h4>Transparent Pricing</h4>
            <p>No hidden charges on sale or rent</p>
          </div>
        </div>

        <div className="footer-perk-item">
          <span className="perk-icon">🤝</span>
          <div>
            <h4>Managed Support</h4>
            <p>Help from enquiry to move-in</p>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-col brand-col">
          <h2 className="footer-logo">Property Manager</h2>
          <p className="footer-desc">
            List, search and manage apartments, villas, plots and commercial spaces for sale or rent, all in one place.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/properties">All Properties</Link></li>
            <li><Link to="/wishlist">Saved Properties</Link></li>
            <li><Link to="/visits">My Site Visits</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Property Types</h3>
          <ul>
            <li><Link to="/properties?category=Apartment">Apartments</Link></li>
            <li><Link to="/properties?category=Villa">Villas</Link></li>
            <li><Link to="/properties?category=Plot">Plots</Link></li>
            <li><Link to="/properties?category=Commercial">Commercial Spaces</Link></li>
            <li><Link to="/properties?category=PG">PG & Co-living</Link></li>
          </ul>
        </div>

        <div className="footer-col newsletter-col">
          <h3>Get New Listings</h3>
          <p>Enter your email and we'll let you know when new properties are added.</p>
          <form
            className="footer-newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! You'll hear from us when new properties are listed.");
              e.currentTarget.reset();
            }}
          >
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Property Manager. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
