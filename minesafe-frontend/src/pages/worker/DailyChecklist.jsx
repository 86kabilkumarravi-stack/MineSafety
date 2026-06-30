import React, { useEffect, useState } from 'react';
import * as checklistService from '../../services/checklistService';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/helpers';
import ChecklistForm from '../../components/worker/ChecklistForm';

const DailyChecklist = () => {
  const { user } = useAuth();
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    shift: user?.shift || 'Day',
    gasLevelCheck: false,
    ventilationCheck: false,
    ppeCheck: false,
    equipmentCheck: false,
    emergencyGearCheck: false,
    comments: ''
  });

  const fetchChecklists = async () => {
    if (!user) return;
    try {
      const res = await checklistService.getChecklistsByWorker(user.id);
      setChecklists(res);
    } catch (err) {
      setError(err.message || 'Failed to load safety checklists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChecklists();
  }, [user]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await checklistService.submitChecklist(formData);
      setSuccess('Daily checklist submitted successfully!');
      setFormData({
        shift: user?.shift || 'Day',
        gasLevelCheck: false,
        ventilationCheck: false,
        ppeCheck: false,
        equipmentCheck: false,
        emergencyGearCheck: false,
        comments: ''
      });
      fetchChecklists();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to submit checklist');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Daily Shift Safety Checklist</h2>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        {success && <div className="notice success-msg">{success}</div>}
        <ChecklistForm 
          formData={formData} 
          onChange={handleChange} 
          onSubmit={handleSubmit} 
        />
      </section>


      <section className="panel card-glass">
        <div className="panel-head">
          <h2>My Past Submissions</h2>
          <span>{checklists.length}</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Shift</th>
                <th>Status</th>
                <th>Comments</th>
              </tr>
            </thead>
            <tbody>
              {checklists.length > 0 ? (
                checklists.map((c) => (
                  <tr key={c.id}>
                    <td>{formatDate(c.date)}</td>
                    <td>{c.shift || 'Day'}</td>
                    <td>
                      <span className={`badge status-${c.passed ? 'passed' : 'failed'}`}>
                        {c.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </td>
                    <td>{c.comments || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" className="empty">No checklists submitted yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DailyChecklist;
