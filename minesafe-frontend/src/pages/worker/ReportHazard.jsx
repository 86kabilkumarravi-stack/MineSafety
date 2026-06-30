import React, { useEffect, useState } from 'react';
import * as hazardService from '../../services/hazardService';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import HazardForm from '../../components/worker/HazardForm';

const ReportHazard = () => {
  const { user } = useAuth();
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    severity: 'MEDIUM'
  });

  const fetchHazards = async () => {
    if (!user) return;
    try {
      const res = await hazardService.getAllHazards();
      setHazards(res.filter(h => h.reportedById === user.id));
    } catch (err) {
      setError(err.message || 'Failed to load hazard reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHazards();
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await hazardService.createHazard(formData);
      setSuccess('Hazard report submitted successfully!');
      setFormData({
        title: '',
        description: '',
        location: '',
        severity: 'MEDIUM'
      });
      fetchHazards();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to submit report');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Report Safety Hazard</h2>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        {success && <div className="notice success-msg">{success}</div>}
        <HazardForm 
          formData={formData} 
          onChange={handleChange} 
          onSubmit={handleSubmit} 
        />
      </section>


      <section className="panel card-glass">
        <div className="panel-head">
          <h2>My Hazard Reports</h2>
          <span>{hazards.length}</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {hazards.length > 0 ? (
                hazards.map((h) => (
                  <tr key={h.id}>
                    <td><strong>{h.title}</strong></td>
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
                    <td>{h.remarks || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="empty">No hazards reported yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ReportHazard;
