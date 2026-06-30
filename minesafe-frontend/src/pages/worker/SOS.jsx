import React, { useEffect, useState } from 'react';
import * as sosService from '../../services/sosService';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import { formatDateTime } from '../../utils/helpers';
import SOSButton from '../../components/worker/SOSButton';
import { useLanguage } from '../../context/LanguageContext';

const SOS = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const fetchAlerts = async () => {
    if (!user) return;
    try {
      const res = await sosService.getAllSOS();
      setAlerts(res.filter(a => a.workerId === user.id));
    } catch (err) {
      setError(err.message || 'Failed to load SOS logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [user]);

  const handleTrigger = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!location) {
      setError('Please specify your current location/shaft before triggering SOS');
      return;
    }
    try {
      await sosService.triggerSOS({
        location,
        message: message || 'Emergency Help Required!'
      });
      setSuccess('SOS emergency beacon transmitted! Assistance has been notified.');
      setLocation('');
      setMessage('');
      fetchAlerts();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to trigger SOS');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
        <div className="panel-head" style={{ alignSelf: 'stretch', justifyContent: 'center' }}>
          <h2 style={{ color: 'var(--error)', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('distressBeacon')}</h2>
        </div>
        
        {error && <div className="notice error-msg" style={{ width: '100%' }}>{error}</div>}
        {success && <div className="notice success-msg" style={{ width: '100%' }}>{success}</div>}

        <form onSubmit={handleTrigger} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <label className="field" style={{ width: '100%' }}>
            {t('locationField')}
            <input 
              value={location} 
              onChange={(e) => setLocation(e.target.value)} 
              placeholder={t('locationPlaceholder')}
              required 
            />
          </label>

          <label className="field" style={{ width: '100%' }}>
            {t('situationField')}
            <input 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              placeholder={t('situationPlaceholder')}
            />
          </label>

          <SOSButton />

          
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '12px' }}>
            {t('sosWarning')}
          </p>
        </form>
      </section>

      <section className="panel card-glass">
        <div className="panel-head">
          <h2>{t('mySosLog')}</h2>
          <span>{alerts.length}</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('location')}</th>
                <th>{t('message')}</th>
                <th>{t('time')}</th>
                <th>{t('status')}</th>
              </tr>
            </thead>
            <tbody>
              {alerts.length > 0 ? (
                alerts.map((a) => (
                  <tr key={a.id} className={a.status === 'ACTIVE' ? 'sos-row' : ''}>
                    <td>{a.location}</td>
                    <td>{a.message || t('distressAlert')}</td>
                    <td>{formatDateTime(a.alertTime)}</td>
                    <td>
                      <span className={`badge badge-${a.status.toLowerCase()}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" className="empty">{t('noAlerts')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default SOS;
