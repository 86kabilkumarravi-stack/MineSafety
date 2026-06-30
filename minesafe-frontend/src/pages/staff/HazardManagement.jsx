import React, { useEffect, useState } from 'react';
import * as hazardService from '../../services/hazardService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';

const HazardManagement = () => {
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [remarksInput, setRemarksInput] = useState({});

  const fetchHazards = async () => {
    try {
      const res = await hazardService.getAllHazards();
      setHazards(res);
    } catch (err) {
      setError(err.message || 'Failed to load hazard reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHazards();
  }, []);

  const handleResolve = async (id) => {
    setError('');
    const remarks = remarksInput[id] || 'Resolved by Supervisor';
    try {
      await hazardService.updateHazard(id, { status: 'RESOLVED', remarks });
      fetchHazards();
    } catch (err) {
      setError(err.message || 'Failed to resolve hazard');
    }
  };

  const handleRemarksChange = (id, value) => {
    setRemarksInput({
      ...remarksInput,
      [id]: value
    });
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Site Hazard Management</h2>
          <span>{hazards.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Location</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Reported By</th>
                <th>Date</th>
                <th>Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {hazards.length > 0 ? (
                hazards.map((h) => (
                  <tr key={h.id}>
                    <td><strong>{h.title}</strong></td>
                    <td>{h.description}</td>
                    <td>{h.location}</td>
                    <td>
                      <span className={`badge severity-${h.severity.toLowerCase()}`}>
                        {h.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`badge status-${h.status.toLowerCase()}`}>
                        {h.status}
                      </span>
                    </td>
                    <td>{h.reportedByName || 'Worker'}</td>
                    <td>{formatDateTime(h.reportedDate)}</td>
                    <td>{h.remarks || '-'}</td>
                    <td>
                      {h.status !== 'RESOLVED' ? (
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <input 
                            placeholder="Add action notes"
                            value={remarksInput[h.id] || ''}
                            onChange={(e) => handleRemarksChange(h.id, e.target.value)}
                            style={{ padding: '4px 8px', fontSize: '12px', minWidth: '120px', borderRadius: '4px', border: '1px solid var(--border)' }}
                          />
                          <button onClick={() => handleResolve(h.id)} className="primary-small-btn">
                            Resolve
                          </button>
                        </div>
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="9" className="empty">No hazards reported</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default HazardManagement;
