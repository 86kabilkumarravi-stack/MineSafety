import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as dashboardService from '../../services/dashboardService';
import Loader from '../../components/common/Loader';
import { AlertTriangle, CheckSquare, HardHat, PlayCircle, Radio, Shield } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getWorkerDashboard();
      setData(res);
    } catch (err) {
      setError(err.message || 'Failed to load worker dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="dashboard-content">
      {error && <div className="notice error-msg">{error}</div>}

      <section className="role-dashboard-hero worker-hero card-glass">
        <div>
          <span className="role-kicker">Worker Shift Panel</span>
          <h2>Personal safety tasks and emergency tools</h2>
          <p>Check assigned equipment, complete the daily checklist, report hazards, and trigger SOS when needed.</p>
        </div>
        <div className="hero-status">
          <HardHat size={30} />
          <span>Worker</span>
        </div>
      </section>

      <div className="worker-action-grid">
        <Link to="/worker/checklist" className={`worker-action-card card-glass ${data?.submittedChecklistToday ? 'complete' : 'attention'}`}>
          <CheckSquare size={24} />
          <div>
            <strong>{data?.submittedChecklistToday ? 'Checklist Submitted' : 'Submit Checklist'}</strong>
            <span>{data?.submittedChecklistToday ? 'Your shift checklist is complete.' : 'Complete your required daily safety checks.'}</span>
          </div>
        </Link>
        <Link to="/worker/equipment" className="worker-action-card card-glass">
          <HardHat size={24} />
          <div>
            <strong>My Equipment</strong>
            <span>{data?.myAssignedEquipmentCount || 0} assigned item{(data?.myAssignedEquipmentCount || 0) === 1 ? '' : 's'}.</span>
          </div>
        </Link>
        <Link to="/worker/report-hazard" className="worker-action-card card-glass">
          <AlertTriangle size={24} />
          <div>
            <strong>Report Hazard</strong>
            <span>{data?.reportedHazardsCount || 0} hazard report{(data?.reportedHazardsCount || 0) === 1 ? '' : 's'} submitted.</span>
          </div>
        </Link>
        <Link to="/worker/sos" className="worker-action-card card-glass sos-action-card">
          <Radio size={24} />
          <div>
            <strong>SOS Emergency</strong>
            <span>Open emergency alert panel.</span>
          </div>
        </Link>
      </div>

      <div className="stat-grid role-stat-grid">
        <article className="stat card-glass">
          <div className="stat-icon equip-color"><HardHat size={24} /></div>
          <div><span>My Gear</span><strong>{data?.myAssignedEquipmentCount || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon success-color"><CheckSquare size={24} /></div>
          <div><span>Shift Checklist</span><strong>{data?.submittedChecklistToday ? 'Submitted' : 'Pending'}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon staff-color"><PlayCircle size={24} /></div>
          <div><span>Training Videos</span><strong>{data?.watchVideosCount || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon warning-color"><AlertTriangle size={24} /></div>
          <div><span>Hazards Reported</span><strong>{data?.reportedHazardsCount || 0}</strong></div>
        </article>
      </div>

      <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Recent Hazards</h2>
            <span>{data?.recentHazards?.length || 0}</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentHazards && data.recentHazards.length > 0 ? (
                  data.recentHazards.map((hazard) => (
                    <tr key={hazard.id}>
                      <td>{hazard.title}</td>
                      <td>{hazard.location}</td>
                      <td>
                        <span className={`badge severity-${hazard.severity.toLowerCase()}`}>
                          {hazard.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`badge status-${hazard.status.toLowerCase()}`}>
                          {hazard.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="4" className="empty">No hazards reported</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
