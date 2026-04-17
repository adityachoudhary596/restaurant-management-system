import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const ADMIN_EMAIL = "admin@restaurant.com";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = isSignUp ? "/api/auth/signup" : "/api/auth/login";
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
        setLoading(false);
        return;
      }

      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      // Redirect based on role
      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/menu");
      }
    } catch (err) {
      setError("Server error. Make sure backend is running.");
    }

    setLoading(false);
  };

  const handleGoogleLogin = () => {
    // Redirect to backend Google OAuth
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  const handleFacebookLogin = () => {
    // Redirect to backend Facebook OAuth
    window.location.href = "http://localhost:5000/api/auth/facebook";
  };

  const handleDemoLogin = (role) => {
    const demoUser = role === "admin"
      ? { name: "Admin User", email: "admin@restaurant.com", role: "admin" }
      : { name: "Guest User", email: "guest@restaurant.com", role: "user" };

    localStorage.setItem("user", JSON.stringify(demoUser));
    localStorage.setItem("token", "demo-token");

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/menu");
    }
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="floating-icons">
          <span>🍕</span><span>🍜</span><span>🍔</span><span>🍣</span>
          <span>🥘</span><span>🍰</span><span>🧆</span><span>🍱</span>
        </div>
      </div>

      <div className="login-container">
        {/* Left Panel */}
        <div className="login-left">
          <div className="brand">
            <div className="brand-icon">🍽️</div>
            <h1>Flavour<span>Hub</span></h1>
            <p>Your ultimate dining experience</p>
          </div>

          <div className="features">
            <div className="feature">
              <span className="feature-icon">🍕</span>
              <div>
                <h4>60+ Menu Items</h4>
                <p>Indian, Chinese, Italian, Korean & more</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <div>
                <h4>Fast Ordering</h4>
                <p>Add to cart & checkout in seconds</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🔐</span>
              <div>
                <h4>Admin Panel</h4>
                <p>Full control over menu & orders</p>
              </div>
            </div>
          </div>

          {/* Demo Login Buttons */}
          <div className="demo-section">
            <p className="demo-label">⚡ Try Demo Mode</p>
            <div className="demo-buttons">
              <button className="demo-btn user-demo" onClick={() => handleDemoLogin("user")}>
                <span>👤</span> Enter as User
              </button>
              <button className="demo-btn admin-demo" onClick={() => handleDemoLogin("admin")}>
                <span>🔐</span> Enter as Admin
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="login-right">
          <div className="form-card">
            <div className="form-toggle">
              <button
                className={!isSignUp ? "active" : ""}
                onClick={() => { setIsSignUp(false); setError(""); }}
              >
                Sign In
              </button>
              <button
                className={isSignUp ? "active" : ""}
                onClick={() => { setIsSignUp(true); setError(""); }}
              >
                Sign Up
              </button>
            </div>

            <h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
            <p className="form-subtitle">
              {isSignUp
                ? "Join us and start ordering delicious food!"
                : "Sign in to access your account"}
            </p>

            {/* Social Login */}
            <div className="social-buttons">
              <button className="social-btn google-btn" onClick={handleGoogleLogin}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>
              <button className="social-btn facebook-btn" onClick={handleFacebookLogin}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
            </div>

            <div className="divider">
              <span>or</span>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit}>
              {isSignUp && (
                <div className="field">
                  <label>Full Name</label>
                  <div className="input-wrap">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required={isSignUp}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="field">
                <label>Email Address</label>
                <div className="input-wrap">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                {formData.email === ADMIN_EMAIL && (
                  <span className="admin-hint">🔐 Admin account detected</span>
                )}
              </div>

              <div className="field">
                <label>Password</label>
                <div className="input-wrap">
                  <span className="input-icon">🔒</span>
                  <input
                    type="password"
                    placeholder="••••••••"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              {error && <div className="error-msg">⚠️ {error}</div>}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <span className="btn-spinner"></span>
                ) : (
                  isSignUp ? "Create Account 🚀" : "Sign In →"
                )}
              </button>
            </form>

            {/* Admin Hint */}
            <div className="admin-hint-box">
              <p>🔐 <strong>Admin access?</strong> Use email: <code>admin@restaurant.com</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
