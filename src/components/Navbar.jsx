import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

function Navbar() {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [userEmail, setUserEmail] = useState(
    localStorage.getItem("userEmail") || ""
  );
  const [userRole, setUserRole] = useState(
    localStorage.getItem("userRole") || "user"
  );

  const wishlist = useSelector((state) => state.wishlist || []);

  useEffect(() => {
    function updateLoginStatus() {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      setUserEmail(localStorage.getItem("userEmail") || "");
      setUserRole(localStorage.getItem("userRole") || "user");
    }

    window.addEventListener("storage", updateLoginStatus);
    window.addEventListener("authChange", updateLoginStatus);

    return () => {
      window.removeEventListener("storage", updateLoginStatus);
      window.removeEventListener("authChange", updateLoginStatus);
    };
  }, []);

  const isActive = (path) => location.pathname === path;
  const isAdmin = isLoggedIn && userRole === "admin";

  return (
    <header className="main-navbar-header">
      <div className="nav-inner-container">
        <Link to="/" className="nav-brand-logo">
          <span className="brand-icon">🏠</span>
          <div className="brand-text">
            <span className="brand-main">PROPERTY</span>
            <span className="brand-sub">MANAGER</span>
          </div>
        </Link>

        <nav className="nav-links-menu">
          <Link to="/" className={`nav-link-item ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>

          <Link
            to="/properties"
            className={`nav-link-item ${isActive("/properties") ? "active" : ""}`}
          >
            Properties
          </Link>

          <Link
            to="/wishlist"
            className={`nav-link-item ${isActive("/wishlist") ? "active" : ""}`}
          >
            Saved
            {wishlist.length > 0 && (
              <span className="nav-counter-badge">{wishlist.length}</span>
            )}
          </Link>

          <Link
            to="/visits"
            className={`nav-link-item ${isActive("/visits") ? "active" : ""}`}
          >
            Site Visits
          </Link>

          {isAdmin && (
            <Link
              to="/add-property"
              className={`nav-link-item nav-admin-link ${isActive("/add-property") ? "active" : ""}`}
            >
              ➕ Add Property
            </Link>
          )}
        </nav>

        <div className="nav-right-actions">
          {!isLoggedIn ? (
            <div className="nav-auth-buttons">
              <Link to="/login" className="nav-login-btn">Log In</Link>
              <Link to="/register" className="nav-register-btn">Register</Link>
            </div>
          ) : (
            <div className="nav-user-profile-menu">
              <span
                className={`user-email-badge ${isAdmin ? "admin-profile" : ""}`}
                title={userEmail}
              >
                {isAdmin ? "👑 Admin" : `👤 ${userEmail ? userEmail.split("@")[0] : "User"}`}
              </span>
              <Link to="/logout" className="nav-logout-btn">Logout</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
