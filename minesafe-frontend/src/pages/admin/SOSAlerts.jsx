import React, { useEffect, useState } from 'react';
import * as sosService from '../../services/sosService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';

const SOSAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAlerts = async () => {
    try {
      const res = await sosService.getAllSOS();
      setAlerts(res);
    } catch (err) {
      setError(err.message || 'Failed to load SOS alerts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    setError('');
    try {
      await sosService.updateSOSStatus(id, status);
      fetchAlerts();
    } catch (err) {
      setError(err.message || 'Failed to update SOS status');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Active & Past SOS Signals</h2>
          <span>{alerts.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Contact</th>
                <th>Location</th>
                <th>Message</th>
                <th>Alert Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {alerts.length > 0 ? (
                alerts.map((a) => (
                  <tr key={a.id} className={a.status === 'ACTIVE' ? 'sos-row' : ''}>
                    <td><strong>{a.workerName}</strong></td>
                    <td>{a.workerContactNumber || '-'}</td>
                    <td>{a.location}</td>
                    <td>{a.message || 'Emergency!'}</td>
                    <td>{formatDateTime(a.alertTime)}</td>
                    <td>
                      <span className={`badge badge-${a.status.toLowerCase()}`}>
                        {a.status}
                      </span>
                    </td>
                    <td>
                      {a.status === 'ACTIVE' ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            onClick={() => handleUpdateStatus(a.id, 'ACKNOWLEDGED')}
                            className="primary-small-btn"
                          >
                            Ack
                          </button>
                          <button 
                            onClick={() => handleUpdateStatus(a.id, 'RESOLVED')}
                            className="success-small-btn"
                          >
                            Resolve
                          </button>
                        </div>
                      ) : a.status === 'ACKNOWLEDGED' ? (
                        <button 
                          onClick={() => handleUpdateStatus(a.id, 'RESOLVED')}
                          className="success-small-btn"
                        >
                          Resolve
                        </button>
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="empty">No emergency beacons triggered</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default SOSAlerts;
