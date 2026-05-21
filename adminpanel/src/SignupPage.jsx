import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';   // ← Add this
import "./App.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function SignupPage() {
  
  const navigate = useNavigate();   // ← Add this

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    
  });

  const [isSignedUp, setIsSignedUp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:1000/signup', formData);
      
      console.log('Signup Success:', response.data);
      alert("signup sucessfully");
      setIsSignedUp(true);

      await axios.post('http://localhost:1000/send-welcome' , {
        email : formData.email,
        name: formData.name
      });

      alert(" SIGNUP SUCCESSFULLY PLEASE CHECK YOUR EMAIL");
      
      setTimeout(() => {
        navigate('/');     
      }, 1500);

    } catch (err) {
      console.error('Signup Error:', err);
      setError(err.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='hello'>
        <form onSubmit={handleSubmit} className='form1'>
          <h2>Enter Your Details</h2>

          {error && <p className="error">{error}</p>}

          <label>Name:</label>
          <input 
            type="text" 
            placeholder="Enter your name" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <br /><br />

          <label>Email:</label>
          <input 
            type="email" 
            placeholder="Enter your email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <br /><br />

          <label>Password:</label>
          <div style={{ position: "relative", marginBottom: "0px" }}>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Enter password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ width: "100%", paddingRight: "40px", marginBottom: "0" }}
            />
            <span 
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center"
              }}
            >
              {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </span>
          </div>
          <br /><br />

          <button type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Signup"}
          </button>
        </form>
    </div>
  );
}

export default SignupPage;