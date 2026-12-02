import { useState } from "react";
import { Link } from "react-router-dom";
import { onImgError } from "../utils/format";

function Visits() {
  const email = localStorage.getItem("userEmail");
  const isAdmin = localStorage.getItem("userRole") === "admin";

  const [visits, setVisits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("visits") || "[]");
    } catch {
      return [];
    }
  });

  const shown = visits
    .filter((v) => isAdmin || v.userEmail === email)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  function updateStatus(id, status) {
    const updated = visits.map((v) => (v.id === id ? { ...v, status } : v));
    setVisits(updated);
    localStorage.setItem("visits", JSON.stringify(updated));
  }

  function remove(id) {
    if (!window.confirm("Remove this visit from the list?")) return;
    const updated = visits.filter((v) => v.id !== id);
    setVisits(updated);
    localStorage.setItem("visits", JSON.stringify(updated));
  }

  return (
    <div className="orders-page-container">
      <h1 className="page-title">{isAdmin ? "All Site Visits" : "My Site Visits"}</h1>

      {shown.length === 0 ? (
        <div className="empty-cart-card">
          <div className="empty-cart-icon">📅</div>
          <h2>No Site Visits Yet</h2>
          <p>Open a property and choose Book Site Visit to schedule one.</p>
          <Link to="/properties" className="shop-now-btn">Browse Properties</Link>
        </div>
      ) : (
        <div className="orders-list">
          {shown.map((v) => (
            <div key={v.id} className="order-history-card">
              <div className="order-history-header">
                <div>
                  <span className="order-id-label">{v.propertyName}</span>
                  <span className="order-date-text">📍 {v.location}</span>
                </div>
                <div className="order-header-right">
                  <span className="order-status-tag">{v.status}</span>
                </div>
              </div>

              <div className="order-history-body">
                <div className="order-history-items">
                  <div className="history-item-row">
                    <img src={v.image} alt={v.propertyName} onError={onImgError} />
                    <div className="history-item-info">
                      <h4>{v.date} at {v.time}</h4>
                      {isAdmin && <p>Visitor: {v.userName} ({v.userEmail})</p>}
                      <p>Phone: {v.phone}</p>
                      {v.note && <p>Note: {v.note}</p>}
                    </div>
                  </div>
                </div>

                <div className="order-history-details">
                  <Link to={`/properties/${v.propertyId}`} className="view-receipt-link">
                    View Property
                  </Link>

                  {v.status === "Scheduled" && (
                    <button type="button" className="card-delete-btn" onClick={() => updateStatus(v.id, "Cancelled")}>
                      Cancel Visit
                    </button>
                  )}

                  {isAdmin && v.status === "Scheduled" && (
                    <button type="button" className="card-edit-btn" onClick={() => updateStatus(v.id, "Completed")}>
                      Mark Completed
                    </button>
                  )}

                  <button type="button" className="card-delete-btn" onClick={() => remove(v.id)}>
                    Remove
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

export default Visits;
