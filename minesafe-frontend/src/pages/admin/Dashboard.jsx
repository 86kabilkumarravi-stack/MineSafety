import React, { useEffect, useState } from 'react';
import * as dashboardService from '../../services/dashboardService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';
import { AlertOctagon, BarChart3, ClipboardList, ShieldCheck, Users } from 'lucide-react';
import DashboardCard from '../../components/admin/DashboardCard';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getAdminDashboard();
      setData(res);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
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

      <section className="role-dashboard-hero admin-hero card-glass">
        <div>
          <span className="role-kicker">Administrator Control Room</span>
          <h2>System-wide safety governance</h2>
          <p>Monitor people, incidents, emergency load, and unresolved risk across the complete MineSafe operation.</p>
        </div>
        <div className="hero-status">
          <ShieldCheck size={30} />
          <span>Admin</span>
        </div>
      </section>

      <div className="stat-grid role-stat-grid">
        <DashboardCard 
          title="Total Staff" 
          value={data?.totalStaff || 0} 
          icon={Users} 
          colorClass="staff-color" 
        />
        <DashboardCard 
          title="Total Workers" 
          value={data?.totalWorkers || 0} 
          icon={Users} 
          colorClass="success-color" 
        />
        <DashboardCard 
          title="Active SOS Alerts" 
          value={data?.activeSOSCount || 0} 
          icon={AlertOctagon} 
          colorClass="sos-color" 
        />
        <DashboardCard 
          title="Open Hazard Reports" 
          value={data?.recentHazards?.filter((hazard) => hazard.status !== 'RESOLVED').length || 0} 
          icon={BarChart3} 
          colorClass="equip-color" 
        />
      </div>

      <div className="dashboard-command-grid">
        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Admin Priorities</h2>
            <span>Today</span>
          </div>
          <div className="priority-list">
            <div className="priority-item">
              <AlertOctagon size={18} />
              <div>
                <strong>Emergency supervision</strong>
                <p>{data?.activeSOSCount || 0} active SOS alert{(data?.activeSOSCount || 0) === 1 ? '' : 's'} need administrative visibility.</p>
              </div>
            </div>
            <div className="priority-item">
              <Users size={18} />
              <div>
                <strong>Workforce coverage</strong>
                <p>{data?.totalStaff || 0} staff supervising {data?.totalWorkers || 0} registered workers.</p>
              </div>
            </div>
            <div className="priority-item">
              <ClipboardList size={18} />
              <div>
                <strong>Risk review</strong>
                <p>{data?.recentHazards?.length || 0} recent hazard report{(data?.recentHazards?.length || 0) === 1 ? '' : 's'} available for audit.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Recent SOS Alerts</h2>
            <span>{data?.recentSOSAlerts?.length || 0}</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Worker</th>
                  <th>Location</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentSOSAlerts && data.recentSOSAlerts.length > 0 ? (
                  data.recentSOSAlerts.map((alert) => (
                    <tr key={alert.id} className={alert.status === 'ACTIVE' ? 'sos-row' : ''}>
                      <td>{alert.workerName}</td>
                      <td>{alert.location}</td>
                      <td>{formatDateTime(alert.alertTime)}</td>
                      <td>
                        <span className={`badge badge-${alert.status.toLowerCase()}`}>
                          {alert.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="4" className="empty">No alerts</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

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
                  <tr><td colSpan="4" className="empty">No hazards</td></tr>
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
