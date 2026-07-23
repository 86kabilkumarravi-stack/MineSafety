import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import * as authService from '../../services/authService';
import BrandLogo from '../../components/common/BrandLogo';
import LanguageSelector from '../../components/common/LanguageSelector';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(username, password);
      const role = user.roleName.replace('ROLE_', '').toLowerCase();
      navigate(`/${role}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || t('invalidCredentials'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const googleAuthUrl = authService.getGoogleAuthUrl();
    if (!googleAuthUrl) {
      setError(t('googleSignInNotConfigured'));
      return;
    }
    window.location.href = googleAuthUrl;
  };

  return (
    <div className="login-screen">
      <div className="auth-lang-selector" style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 10 }}>
        <LanguageSelector />
      </div>
      <form className="login-panel" onSubmit={handleSubmit} autoComplete="off">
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
            <small>{t('safetyOperationsConsole')}</small>
          </div>
        </div>
        
        {error && <div className="notice error-msg">{error}</div>}
        
        <label className="field">
          {t('Username')}
          <input 
            type="text" 
            name="username"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
        </label>
        
        <label className="field">
          {t('Password')}
          <div className="password-field">
            <input 
              type="text" 
              name="password-input"
              autoComplete="off"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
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
              aria-label={showPassword ? t('hidePassword') : t('showPassword')}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>
        
        <button className="primary" type="submit" disabled={loading}>
          {loading ? t('signingIn') : t('Sign in')}
        </button>

        <div className="auth-divider">
          <span>{t('or')}</span>
        </div>

        <button className="google-login-btn" type="button" onClick={handleGoogleLogin} disabled={loading}>
          <span className="google-mark">G</span>
          {t('Continue with Google')}
        </button>

        <p className="auth-footer">
          {t('New to MineSafe? Register here')}
        </p>
      </form>
    </div>
  );
};

export default Login;
