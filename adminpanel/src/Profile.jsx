import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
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
      
      <div style={{ marginBottom: '30px', padding: '20px', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
        <h2>Personal Information</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div style={{ padding: '20px', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
        <h2>Change Password</h2>
        
        {message && <p style={{ color: 'green', marginBottom: '15px' }}>{message}</p>}
        {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}

        <form onSubmit={handleChangePassword} className="product-form" style={{ maxWidth: '400px' }}>
          <input
            type="password"
            name="oldPassword"
            autoComplete="current-password"
            placeholder="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
            style={{ marginBottom: '15px', width: '100%', padding: '10px' }}
          />
          <input
            type="password"
            name="newPassword"
            autoComplete="new-password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            style={{ marginBottom: '15px', width: '100%', padding: '10px' }}
          />
          <input
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{ marginBottom: '15px', width: '100%', padding: '10px' }}
          />
          
          <button type="submit" className="click" style={{ width: '100%', padding: '10px' }}>
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
