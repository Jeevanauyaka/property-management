import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

const DEMO_ADMIN = { email: "admin@property.com", password: "admin123", name: "Property Admin", role: "admin" };
const DEMO_USER = { email: "user@property.com", password: "user123", name: "Property Seeker", role: "user" };

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const mail = email.trim().toLowerCase();

    let loggedUser = null;

    if (mail === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      loggedUser = DEMO_ADMIN;
    } else if (mail === DEMO_USER.email && password === DEMO_USER.password) {
      loggedUser = DEMO_USER;
    } else {
      const found = users.find(
        (u) => u.email.toLowerCase() === mail && u.password === password
      );
      if (found) loggedUser = { ...found, role: found.role || "user" };
    }

    if (!loggedUser) {
      alert("Invalid email or password. Use the demo buttons below to fill an Admin or User login.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", loggedUser.email);
    localStorage.setItem("userName", loggedUser.name || "User");
    localStorage.setItem("userRole", loggedUser.role);
    localStorage.setItem("isAdmin", loggedUser.role === "admin" ? "true" : "false");

    window.dispatchEvent(new Event("authChange"));

    alert(
      loggedUser.role === "admin"
        ? "Logged in as Admin (add, edit and delete properties, manage all site visits)."
        : "Logged in (browse, save properties and book site visits)."
    );

    const destination = location.state?.from?.pathname || "/properties";
    const targetState = location.state?.from?.state;

    navigate(destination, { state: targetState, replace: true });
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">🏠</span>
          <h1>Welcome Back</h1>
          <p>Log in to book site visits, save properties or manage listings.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn auth-btn">Log In</button>

          <div className="demo-roles-group">
            <button
              type="button"
              className="demo-account-btn admin-demo"
              onClick={() => { setEmail(DEMO_ADMIN.email); setPassword(DEMO_ADMIN.password); }}
            >
              👑 Fill Admin ({DEMO_ADMIN.email})
            </button>

            <button
              type="button"
              className="demo-account-btn customer-demo"
              onClick={() => { setEmail(DEMO_USER.email); setPassword(DEMO_USER.password); }}
            >
              👤 Fill User ({DEMO_USER.email})
            </button>
          </div>
        </form>

        <div className="auth-footer-prompt">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
