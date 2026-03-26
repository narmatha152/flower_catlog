import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin, forgotPassword } from '../servise';
import './login.css';

const AdminLogin = () => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [fpPhone, setFpPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fpLoading, setFpLoading] = useState(false);
  const [fpError, setFpError] = useState('');
  const [fpSuccess, setFpSuccess] = useState('');

  const navigate = useNavigate();

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      setError('Phone number must be 10 digits');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const data = await loginAdmin(phone, password);
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Forgot Password
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setFpError('');
    setFpSuccess('');

    if (fpPhone.length !== 10) {
      setFpError('Phone number must be 10 digits');
      return;
    }
    if (newPassword.length < 6) {
      setFpError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setFpError('Passwords do not match');
      return;
    }

    setFpLoading(true);
    try {
      const data = await forgotPassword(fpPhone, newPassword, confirmPassword);
      setFpSuccess(data?.message || 'Password updated successfully!');

      setTimeout(() => {
        setIsForgotMode(false);
        setFpPhone('');
        setNewPassword('');
        setConfirmPassword('');
        setFpSuccess('');
      }, 1500);
    } catch (err) {
      setFpError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setFpLoading(false);
    }
  };

  if (isForgotMode) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2 className="login-title">Reset Access</h2>
          <p className="login-subtitle">Securely reset your admin password</p>

          {fpError && <div className="error-message">{fpError}</div>}
          {fpSuccess && (
            <div style={{ background: '#F0FDF4', color: '#166534', padding: '1rem', borderRadius: '8px', textAlign: 'center', marginBottom: '1.5rem', fontWeight: 600 }}>
              {fpSuccess}
            </div>
          )}

          <form className="login-form" onSubmit={handleForgotSubmit}>
            <div className="form-group">
              <label className="form-label">Admin Phone</label>
              <input
                type="tel"
                className="form-input"
                value={fpPhone}
                onChange={(e) => setFpPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit registered number"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className="form-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                required
              />
            </div>

            <button type="submit" className="auth-btn" disabled={fpLoading}>
              {fpLoading ? 'Processing...' : 'Reset Password'}
            </button>
            <button
              type="button"
              className="forgot-link"
              style={{ textAlign: 'center', marginTop: '1rem' }}
              onClick={() => {
                setIsForgotMode(false);
                setFpError('');
                setFpSuccess('');
              }}
            >
              Back to Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Admin Portal</h2>
        <p className="login-subtitle">Sign in to manage your flower catalog</p>

        {error && <div className="error-message">{error}</div>}

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="e.g. 9876543210"
              required
            />
          </div>
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Password</label>
                <button
                    type="button"
                    className="forgot-link"
                    onClick={() => { setIsForgotMode(true); setError(''); }}
                >
                    Forgot?
                </button>
            </div>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your secure password"
              required
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
