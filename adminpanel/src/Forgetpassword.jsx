import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Forgetpassword() {
  const [email , setEmail ] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await axios.post("http://192.168.1.46:1000/forget-password", { email });
      setMessage("Reset link sent! Please check your email inbox.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send link. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={submit}>
        <h2 className="auth-title">Forgot Password?</h2>
        <p className="auth-subtitle">
          No worries, we'll send you reset instructions.
        </p>
        
        {message && <div className="auth-message auth-success">{message}</div>}
        {error && <div className="auth-message auth-error">{error}</div>}
        
        <div className="auth-input-group">
          <label className="auth-label">Email Address</label>
          <input 
            type="email" 
            className="auth-input"
            placeholder="Enter your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? "Sending link..." : "Send Reset Link"}
        </button>

        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <Link to="/" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = '#f8fafc'} onMouseOut={e => e.target.style.color = '#94a3b8'}>
            ← Back to Login
          </Link>
        </div>
      </form>
    </div>
  )
}
