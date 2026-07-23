import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  CheckCircle2, 
  HardHat, 
  Radio, 
  Activity, 
  Thermometer, 
  Shield, 
  SunMedium,
  Moon,
  ArrowRight 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/common/BrandLogo';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../../components/common/LanguageSelector';

const Home = () => {
  const { user, role } = useAuth();
  const { toggleTheme, isDarkMode } = useTheme();
  const { t } = useLanguage();
  
  // 1. Telemetry State & Simulator
  const [telemetry, setTelemetry] = useState({
    activeMiners: 14,
    gasLevel: 98.4,
    temperature: 22.3,
    alertCount: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => {
        // Random slight fluctuations
        const minerChange = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const newMiners = Math.max(10, Math.min(25, prev.activeMiners + minerChange));
        
        const gasFluctuation = (Math.random() - 0.5) * 0.1;
        const newGas = Math.max(95, Math.min(100, parseFloat((prev.gasLevel + gasFluctuation).toFixed(1))));
        
        const tempFluctuation = (Math.random() - 0.5) * 0.2;
        const newTemp = Math.max(18, Math.min(26, parseFloat((prev.temperature + tempFluctuation).toFixed(1))));

        return {
          activeMiners: newMiners,
          gasLevel: newGas,
          temperature: newTemp,
          alertCount: prev.alertCount
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 2. SOS Simulator State
  const [sosState, setSosState] = useState('idle'); // 'idle', 'counting', 'triggered'
  const [sosCountdown, setSosCountdown] = useState(3);

  useEffect(() => {
    let timer;
    if (sosState === 'counting') {
      timer = setInterval(() => {
        setSosCountdown(prev => {
          if (prev <= 1) {
            setSosState('triggered');
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (sosState === 'idle') {
      setSosCountdown(3);
    }
    return () => clearInterval(timer);
  }, [sosState]);

  const handleSosClick = () => {
    if (sosState === 'idle') {
      setSosState('counting');
      setSosCountdown(3);
    } else {
      setSosState('idle');
    }
  };

  // 3. Scroll Reveal Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // No automatic redirect to allow logged-in users to view the public landing home page

  // SOS Countdown Progress Circle Calculations
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = sosState === 'counting' 
    ? ((3 - sosCountdown) / 3) * 100 
    : sosState === 'triggered' 
      ? 100 
      : 0;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="home-page">
      <header className="home-nav">
        <Link to="/" className="home-brand" aria-label="MineSafe home">
          <BrandLogo size={56} />
          <div>
            <strong>MineSafe</strong>
            <small>{t('mineSafetyOperations')}</small>
          </div>
        </Link>
        <div className="home-actions">
          <LanguageSelector />
          <button
            type="button"
            className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDarkMode ? t('lightMode') : t('darkMode')}`}
        >
          {isDarkMode ? <SunMedium size={16} /> : <Moon size={16} />}
          <span>{isDarkMode ? t('lightMode') : t('darkMode')}</span>
        </button>
          {user && role ? (
            <Link to={`/${role.toLowerCase()}`} className="home-primary-btn">{t('dashboard')}</Link>
          ) : (
            <>
              <Link to="/login" className="home-link-btn">{t('login')}</Link>
              <Link to="/register" className="home-primary-btn">{t('signUp')}</Link>
            </>
          )}
        </div>
      </header>

      <main className="home-main">
        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-hero-copy">
            <span className="role-kicker fadeInUp-1">{t('workerFirstSafety')}</span>
            <h1 className="fadeInUp-2">{t('smartMineProtection')}</h1>
            <p className="fadeInUp-3">
              {t('heroDescription')}
            </p>
            <div className="home-cta-row fadeInUp-4">
              {user && role ? (
                <Link to={`/${role.toLowerCase()}`} className="home-primary-btn large">
                  {t('goToDashboard')} <ArrowRight size={18} style={{ marginLeft: 8 }} />
                </Link>
              ) : (
                <>
                  <Link to="/login" className="home-primary-btn large">
                    {t('enterApplication')} <ArrowRight size={18} style={{ marginLeft: 8 }} />
                  </Link>
                  <Link to="/register" className="home-link-btn large">{t('createAccount')}</Link>
                </>
              )}
            </div>
          </div>

          {/* TELEMETRY WIDGET CARD (UNIQUE HOME FEATURE) */}
          <div className="telemetry-card scaleInUp">
            <div className="telemetry-header">
              <h3>{t('liveTelemetry')}</h3>
              <div className="telemetry-status-badge">
                <span className="pulse-led"></span>
                <span>{t('systemNormal')}</span>
              </div>
            </div>
            
            <div className="telemetry-grid">
              <div className="telemetry-item">
                <span className="telemetry-label">{t('activeMiners')}</span>
                <span className="telemetry-value">
                  <Activity size={18} color="#60a5fa" />
                  <span key={telemetry.activeMiners} className="telemetry-value-animate">
                    {telemetry.activeMiners}
                  </span>
                </span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">{t('atmosphericSafety')}</span>
                <span className="telemetry-value">
                  <Shield size={18} color="#10b981" />
                  <span key={telemetry.gasLevel} className="telemetry-value-animate">
                    {telemetry.gasLevel}%
                  </span>
                </span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">{t('avgTemp')}</span>
                <span className="telemetry-value">
                  <Thermometer size={18} color="#f59e0b" />
                  <span key={telemetry.temperature} className="telemetry-value-animate">
                    {telemetry.temperature}°C
                  </span>
                </span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">{t('activeIncidents')}</span>
                <span className="telemetry-value">
                  <AlertTriangle size={18} color="#ef4444" />
                  <span key={telemetry.alertCount} className="telemetry-value-animate">
                    {telemetry.alertCount}
                  </span>
                </span>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center' }}>
              {t('simulatedTelemetry')}
            </div>
          </div>
        </section>

        {/* SOS INTERACTIVE SIMULATOR SECTION */}
        <section className="home-section reveal-on-scroll" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '64px', paddingBottom: '80px' }}>
          <div className="sos-demo-layout">
            <div className="reveal-slide-left">
              <span className="role-kicker" style={{ color: 'var(--error)' }}>{t('failsafeDemo')}</span>
              <h2 style={{ fontSize: '32px', marginTop: '6px', marginBottom: '16px' }}>{t('zeroDelaySOS')}</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '16px', marginBottom: '20px' }}>
                {t('sosDesc')}
              </p>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--error)', fontWeight: 'bold' }}>✓</span> {t('sosBullet1')}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--error)', fontWeight: 'bold' }}>✓</span> {t('sosBullet2')}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--error)', fontWeight: 'bold' }}>✓</span> {t('sosBullet3')}
                </li>
              </ul>
            </div>

            {/* Interactive SOS widget */}
            <div className={`sos-sim-widget reveal-slide-right ${sosState === 'triggered' ? 'triggered' : ''}`}>
              <div className="sos-sim-btn-container">
                {sosState === 'counting' && (
                  <>
                    <span className="sos-ripple-orange ripple-1"></span>
                    <span className="sos-ripple-orange ripple-2"></span>
                    <span className="sos-ripple-orange ripple-3"></span>
                  </>
                )}
                {sosState === 'triggered' && (
                  <>
                    <span className="sos-ripple-red ripple-1"></span>
                    <span className="sos-ripple-red ripple-2"></span>
                    <span className="sos-ripple-red ripple-3"></span>
                  </>
                )}
                <svg className="sos-progress-ring">
                  <circle
                    className="sos-progress-ring-circle"
                    stroke={sosState === 'triggered' ? 'var(--error)' : 'rgba(239, 68, 68, 0.4)'}
                    strokeWidth="4"
                    fill="transparent"
                    r={radius}
                    cx="60"
                    cy="60"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <button 
                  className={`sos-sim-btn ${sosState === 'triggered' ? 'active' : ''}`}
                  onClick={handleSosClick}
                  aria-label="Simulate SOS alert trigger"
                >
                  {sosState === 'idle' && (
                    <>
                      <span>SOS</span>
                      <small>{t('click')}</small>
                    </>
                  )}
                  {sosState === 'counting' && (
                    <span style={{ fontSize: '24px' }}>{sosCountdown}</span>
                  )}
                  {sosState === 'triggered' && (
                    <>
                      <span>{t('sosActive')}</span>
                      <small>{t('sosReset')}</small>
                    </>
                  )}
                </button>
              </div>

              {sosState === 'idle' && (
                <div className="sos-sim-status-label">{t('sosClick')}</div>
              )}
              {sosState === 'counting' && (
                <div className="sos-sim-status-label">{t('sosBroadcasting', { seconds: sosCountdown })}</div>
              )}
              {sosState === 'triggered' && (
                <div className="sos-sim-status-label active">{t('sosTriggered')}</div>
              )}
            </div>
          </div>
        </section>

        {/* BOTTOM SECTION */}
        <section className="home-strip reveal-on-scroll" style={{ marginBottom: '64px' }}>
          <div className="reveal-stagger-item"><Radio size={22} /><span>{t('emergencyBroadcaster')}</span></div>
          <div className="reveal-stagger-item"><AlertTriangle size={22} /><span>{t('hazardMitigator')}</span></div>
          <div className="reveal-stagger-item"><CheckCircle2 size={22} /><span>{t('complianceAudits')}</span></div>
          <div className="reveal-stagger-item"><HardHat size={22} /><span>{t('liveEquipmentLogs')}</span></div>
        </section>
      </main>
    </div>
  );
};

export default Home;
