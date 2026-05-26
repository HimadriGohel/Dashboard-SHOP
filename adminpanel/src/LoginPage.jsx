import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";   
import "./App.css"
import axios from 'axios';
import { FaEye, FaEyeSlash } from "react-icons/fa";


function LoginPage() {
  const [FormData, setFormData] = useState({ email: '', password: '' });
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState("");       
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();   

  // console.log("api call");

 const postData = async (data) => {
  try {
    const response = await axios.post('http://localhost:1000/login', 
      data,                 
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
   //console.log(data);
   //console.log('Response:', response);

    const result = response.data;  
    //console.log('Result:', result);

    sessionStorage.setItem("token",result.token);
    sessionStorage.setItem("user" , JSON.stringify(response.data.user));

    console.log("role: " , result.user.role);
    sessionStorage.setItem("role" , result.user.role);

    if (response.status === 200 && result.success) {

       if(result.user.role === 'superadmin'){
        navigate("/dashboard")
       }
       else if (result.user.role === "user"){
        navigate("/user-dashboard");
       }
       else{
        navigate("/");
       }
      setIsLogin(true);
    } else {
      setError(result.message || "Login failed");
    }
  } catch (error) {
    console.error('Login Error:', error);
  
    const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
    setError(errorMessage);
  }
};
  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setError("");
    await postData(FormData);
  };

  return (
    <div className="hello">
      {isLogin && <div className="success">Login successfully! Redirecting...</div>}

      {!isLogin && (
        <form onSubmit={handlesubmit} className="form1">  
          <h2>Login</h2>
          <label>Email:</label>
          <input 
            type="email" 
            name="email" 
            value={FormData.email}
            onChange={handlechange} 
            required 
          />
          <br /><br />
          
          <label>Password:</label>
          <div style={{ position: "relative", marginBottom: "0px" }}>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password" 
              value={FormData.password}
              onChange={handlechange} 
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
          
          <div style={{ textAlign: "right", marginTop: "10px", marginBottom: "15px" }}>
            <Link to ="/forget-password" style={{ fontSize: "14px", textDecoration: "none", color: "#007bff" }}>Forgot Password?</Link>
          </div>

          {error && <p style={{color: 'red'}}>{error}</p>}

          <button type="submit">Login</button>
          <p>Don't have an account? <a href="/signup">Signup</a></p>
        </form>
      )}
    </div>
  );
}

export default LoginPage;