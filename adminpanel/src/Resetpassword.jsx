import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import './Auth.css';
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Resetpassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [newPassword , setNewPassword] = useState("");
  const [confirmPassword , setConfirmPaasword ] = useState(""); 
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const[showPassword , setShowpassword] = useState(false);
  const[showConfirmPassword , setShowConfirmPassword] = useState(false);

  const Onsubmit = async(e) =>{
    e.preventDefault();
    if(newPassword !== confirmPassword){
      return setError("Passwords do not match");
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await axios.post("http://localhost:1000/reset-password" , {
        token,
        password : newPassword
      });
      setMessage("Password successfully reset! Redirecting to login...");
      setTimeout(() => {
      navigate("/"); 
      }, 2500);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired token.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={Onsubmit}>
        <h2 className="auth-title">Set New Password</h2>
        <p className="auth-subtitle">
          Your new password must be different from previous used passwords.
        </p>
        
        {message && <div className="auth-message auth-success">{message}</div>}
        {error && <div className="auth-message auth-error">{error}</div>}


        <div className="auth-input-group">
          <label className="auth-label">New Password</label>
          <div className="password-wrapper">
            <input 
              type={showPassword ? "text" : "password"} 
              className="auth-input"
              placeholder="••••••••" 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
            />
            <span className="password-toggle" onClick={() => setShowpassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>

  
        <div className="auth-input-group">
          <label className="auth-label">Confirm Password</label>
          <div className="password-wrapper">
            <input 
              type={showConfirmPassword ? "text" : "password"} 
              className="auth-input"
              placeholder="••••••••" 
              value={confirmPassword}
              onChange={(e) => setConfirmPaasword(e.target.value)}
              required
              minLength={6}
            />
            <span className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>
       

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? "Resetting Password..." : "Reset Password"}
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
