import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeWishlist } from "../features/wishlistSlice";
import { formatPrice, onImgError } from "../utils/format";

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector((state) => state.wishlist || []);

  return (
    <div className="wishlist-page-container">
      <div className="wishlist-header-bar">
        <div>
          <span className="products-subtag">Shortlist</span>
          <h1>Saved Properties ({wishlist.length})</h1>
        </div>

        {wishlist.length > 0 && (
          <Link to="/properties" className="continue-shopping-pill">
            ← Keep Browsing
          </Link>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-cart-card">
          <div className="empty-cart-icon">💖</div>
          <h2>No Saved Properties</h2>
          <p>Tap the heart on any property to save it here for later.</p>
          <Link to="/properties" className="shop-now-btn">Browse Properties</Link>
        </div>
      ) : (
        <div className="wishlist-items-grid">
          {wishlist.map((property) => (
            <div key={property.id} className="wishlist-card-enhanced">
              <div className="wishlist-media-box">
                <Link to={`/properties/${property.id}`}>
                  <img src={property.image} alt={property.name} onError={onImgError} />
                </Link>
                <button
                  type="button"
                  className="wishlist-remove-pill"
                  onClick={() => dispatch(removeWishlist(property.id))}
                  title="Remove"
                >
                  ✕
                </button>
              </div>

              <div className="wishlist-card-body">
                <span className="card-brand-tag">{property.builder}</span>
                <h3 className="wishlist-card-title">
                  <Link to={`/properties/${property.id}`}>{property.name}</Link>
                </h3>
                <p>📍 {property.location}, {property.city}</p>

                <div className="card-pricing-row">
                  <span className="current-price">
                    {formatPrice(property.price, property.listingType)}
                  </span>
                </div>

                <div className="wishlist-action-btns">
                  <button
                    type="button"
                    className="wishlist-move-cart-btn"
                    onClick={() =>
                      navigate(`/properties/${property.id}`, { state: { openVisit: true } })
                    }
                  >
                    📅 Book Visit
                  </button>

                  <button
                    type="button"
                    className="wishlist-buy-btn"
                    onClick={() => navigate(`/properties/${property.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
