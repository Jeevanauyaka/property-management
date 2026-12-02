import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addWishlist, removeWishlist } from "../features/wishlistSlice";
import { deleteProperty } from "../data/propertyStore";
import { formatPrice, onImgError } from "../utils/format";

function PropertyCard({ property, onDelete }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.wishlist || []);
  const isSaved = wishlist.some((item) => item.id === property.id);
  const isAdmin = localStorage.getItem("userRole") === "admin";

  function handleDelete() {
    if (!window.confirm(`Delete "${property.name}"?`)) return;

    deleteProperty(property.id);
    dispatch(removeWishlist(property.id));

    if (onDelete) onDelete(property.id);
    else window.location.reload();
  }

  function handleSaveToggle() {
    if (isSaved) {
      dispatch(removeWishlist(property.id));
    } else {
      dispatch(addWishlist(property));
      alert(`"${property.name}" saved to your list! ❤️`);
    }
  }

  function handleBookVisit() {
    navigate(`/properties/${property.id}`, { state: { openVisit: true } });
  }

  return (
    <div className="product-card-enhanced">
      <div className="card-media-wrapper">
        <Link to={`/properties/${property.id}`} className="card-image-link">
          <img
            src={property.image}
            alt={property.name}
            className="product-main-img"
            loading="lazy"
            onError={onImgError}
          />
        </Link>

        {property.badge && (
          <span className="product-badge-pill">{property.badge}</span>
        )}

        <span className="product-discount-pill">
          {property.listingType === "Rent" ? "For Rent" : "For Sale"}
        </span>

        <button
          type="button"
          className={`wishlist-heart-btn ${isSaved ? "active" : ""}`}
          onClick={handleSaveToggle}
          title={isSaved ? "Remove from saved" : "Save property"}
        >
          {isSaved ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="card-body-content">
        <div className="card-meta-top">
          <span className="card-brand-tag">{property.builder}</span>
          <span className="card-rating-tag">
            ⭐ {property.rating || 4.5} ({property.reviewsCount || 0})
          </span>
        </div>

        <h3 className="card-product-title">
          <Link to={`/properties/${property.id}`}>{property.name}</Link>
        </h3>

        <div className="card-category-info">
          <span>{property.type}</span>
          {property.area ? <span> • {Number(property.area).toLocaleString("en-IN")} sq ft</span> : null}
          <span> • 📍 {property.location}, {property.city}</span>
        </div>

        <div className="card-pricing-row">
          <span className="current-price">
            {formatPrice(property.price, property.listingType)}
          </span>
        </div>

        <div className="card-buy-actions-row">
          <button type="button" className="btn-add-to-cart" onClick={handleBookVisit}>
            📅 Book Site Visit
          </button>

          <Link to={`/properties/${property.id}`} className="btn-buy-now">
            View Details
          </Link>
        </div>

        {isAdmin && (
          <div className="card-secondary-actions">
            <Link
              to={`/edit-property/${property.id}`}
              className="card-edit-btn"
              title="Admin: edit property"
            >
              ✏️ Edit
            </Link>

            <button
              type="button"
              className="card-delete-btn"
              onClick={handleDelete}
              title="Admin: delete property"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PropertyCard;
