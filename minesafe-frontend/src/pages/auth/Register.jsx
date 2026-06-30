import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import * as authService from '../../services/authService';
import { validatePassword } from '../../utils/validators';
import BrandLogo from '../../components/common/BrandLogo';
import LanguageSelector from '../../components/common/LanguageSelector';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'WORKER',
    name: '',
    fullName: '',
    contactNumber: '',
    designation: '',
    shift: 'Day'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validatePassword(formData.password)) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = formData;
      await authService.register(payload);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    const googleAuthUrl = authService.getGoogleAuthUrl();
    if (!googleAuthUrl) {
      setError('Google sign-up is not configured yet. Add VITE_GOOGLE_AUTH_URL after enabling Google OAuth on the backend.');
      return;
    }
    window.location.href = googleAuthUrl;
  };

  return (
    <div className="login-screen">
      <div className="auth-lang-selector" style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 10 }}>
        <LanguageSelector />
      </div>
      <form className="login-panel" style={{ maxWidth: '480px' }} onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          name="fake-username"
          autoComplete="off"
          tabIndex="-1"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
        />
        <input
          type="password"
          name="fake-password"
          autoComplete="new-password"
          tabIndex="-1"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
        />
        <div className="brand login-brand">
          <BrandLogo size={52} />
          <div>
            <strong>MineSafe</strong>
            <small>Create an account</small>
          </div>
        </div>
        
        {error && <div className="notice error-msg">{error}</div>}
        {success && <div className="notice success-msg">{success}</div>}
        
        <div className="form-grid" style={{ gap: '12px' }}>
          <label className="field">
            Full Name
            <input name="fullName" autoComplete="off" value={formData.fullName || formData.name || ''} onChange={(e) => setFormData({ ...formData, fullName: e.target.value, name: e.target.value })} />
          </label>

          <label className="field">
            Username *
            <input
              name="username"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </label>
          
          <label className="field">
            Email *
            <input name="email" type="email" autoComplete="off" value={formData.email} onChange={handleChange} required />
          </label>
          
          <div className="password-pair">
            <label className="field">
              Password *
              <div className="password-field">
                <input
                  type="text"
                  name="password"
                  autoComplete="off"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  style={{
                    WebkitTextSecurity: showPassword ? 'none' : 'disc',
                    MozTextSecurity: showPassword ? 'none' : 'disc',
                    textSecurity: showPassword ? 'none' : 'disc'
                  }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <label className="field">
              Confirm Password *
              <input
                type="text"
                name="confirmPassword"
                autoComplete="off"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                style={{
                  WebkitTextSecurity: showPassword ? 'none' : 'disc',
                  MozTextSecurity: showPassword ? 'none' : 'disc',
                  textSecurity: showPassword ? 'none' : 'disc'
                }}
              />
            </label>
          </div>
          
          <label className="field">
            Contact Number
            <input name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
          </label>
          
          <label className="field">
            Designation
            <input name="designation" placeholder="e.g. Drill Operator" value={formData.designation} onChange={handleChange} />
          </label>
          



        </div>
        
        <button className="primary" type="submit" disabled={loading} style={{ marginTop: '16px' }}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <button className="google-login-btn" type="button" onClick={handleGoogleRegister} disabled={loading}>
          <span className="google-mark">G</span>
          Continue with Google
        </button>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
