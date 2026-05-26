import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEye, FaEyeSlash, FaRegUser, FaPencilAlt } from 'react-icons/fa';
import './App.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {


    const userData = sessionStorage.getItem('user');


    if (userData) {
      setUser(JSON.parse(userData));
    }

    const savedImage = localStorage.getItem('profileImage');
    if(savedImage){
      setProfileImage(savedImage);
    }
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://localhost:1000/change-password', {
        userId: user.id || user._id,
        oldPassword,
        newPassword
      });

      if (response.data.success) {
        setMessage('Password changed successfully');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setError(response.data.message || 'Failed to change password');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    }
  };

  if (!user) return <div className="page-content">Loading profile...</div>;

  return (
    <div className="page-content">
      <h1 className="page-title">User Profile</h1>
      
      {/* Top Banner */}
      <div className="profile-banner">
        <div className="profile-image-container">
          <div className="profile-image-placeholder">
            {profileImage && <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', borderRadius: '15px', objectFit: 'cover' }} />}
          </div>
          <input 
            type="file" 
            id="profile-upload" 
            style={{ display: 'none' }} 
            accept="image/*" 
            onChange={(e) => { 

              const file = e.target.files[0];

              if(file){
                const render = new FileReader();

                render.onloadend = ()=>{
                  setProfileImage(render.result);
                 localStorage.setItem('profileImage' , render.result)
                };
                render.readAsDataURL(file);
              }
            }} 
          />
          <button className="profile-image-edit" title="Edit Photo" type="button" onClick={() => document.getElementById('profile-upload').click()}>
            <FaPencilAlt size={14} />
          </button>
        </div>
        <div className="profile-banner-info">
          <div className="profile-name-row">
            <h2>{user.name || 'Super Admin'}</h2>
            <span className="profile-role">{user.role === 'user' ? 'USER' : 'ADMINISTRATOR'}</span>
          </div>
          <p className="profile-email">{user.email || 'superadmin@example.com'}</p>
        </div>
      </div>

      {/* Personal Info Card */}
      <div className="personal-info-card">
        <div className="card-header-flex">
           <FaRegUser className="card-header-icon" /> <h2>Personal Information</h2>
        </div>
        <div className="info-grid">
          <div className="info-field">
            <label>Full Name</label>
            <div className="info-value">{user.name || 'Super Admin'}</div>
          </div>
          <div className="info-field">
            <label>Email Address</label>
            <div className="info-value">{user.email || 'superadmin@example.com'}</div>
          </div>
        </div>
      </div>

      <div className="change-password-card">
        <div className="change-password-header">
          <h2>Change Password</h2>
        </div>
        
        {message && <p style={{ color: '#10b981', marginBottom: '15px', fontWeight: '500' }}>{message}</p>}
        {error && <p style={{ color: '#ef4444', marginBottom: '15px', fontWeight: '500' }}>{error}</p>}

        <form onSubmit={handleChangePassword}>
          <div className="password-input-group">
            <label>Old Password</label>
            <div className="password-input-wrapper">
              <input
                type={showOldPassword ? "text" : "password"}
                name="oldPassword"
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
              />
              <span
                className="password-toggle-btn"
                onClick={() => setShowOldPassword(!showOldPassword)}
              >
                {showOldPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </span>
            </div>
          </div>

          <div className="password-input-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                autoComplete="new-password"
                placeholder="Enter Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <span
                className="password-toggle-btn"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </span>
            </div>
          </div>

          <div className="password-input-group">
            <label>Re-type New Password</label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Enter Re-type New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <span
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </span>
            </div>
          </div>
          
          <div className="change-password-actions">
            <button type="button" className="btn-cancel" onClick={() => {
              setOldPassword('');
              setNewPassword('');
              setConfirmPassword('');
              setMessage('');
              setError('');
            }}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
