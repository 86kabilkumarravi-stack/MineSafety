import React, { useEffect, useState } from 'react';
import * as dashboardService from '../../services/dashboardService';
import Loader from '../../components/common/Loader';
import { AlertOctagon, AlertTriangle, CheckCircle2, ClipboardCheck, HardHat, Shield, Wrench } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getStaffDashboard();
      setData(res);
    } catch (err) {
      setError(err.message || 'Failed to load staff dashboard');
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

      <section className="role-dashboard-hero staff-hero card-glass">
        <div>
          <span className="role-kicker">Supervisor Operations</span>
          <h2>Equipment, checklists, and field response</h2>
          <p>Track available safety gear, pending worker submissions, hazards, and emergency alerts from one staff console.</p>
        </div>
        <div className="hero-status">
          <Shield size={30} />
          <span>Staff</span>
        </div>
      </section>

      <div className="stat-grid role-stat-grid staff-grid">
        <article className="stat card-glass">
          <div className="stat-icon equip-color"><HardHat size={24} /></div>
          <div><span>Total Gear</span><strong>{data?.totalEquipment || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon success-color"><Shield size={24} /></div>
          <div><span>Available</span><strong>{data?.availableEquipment || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon staff-color"><CheckCircle2 size={24} /></div>
          <div><span>Assigned</span><strong>{data?.assignedEquipment || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon warning-color"><Wrench size={24} /></div>
          <div><span>Maintenance</span><strong>{data?.underMaintenance || 0}</strong></div>
        </article>
        <article className="stat card-glass sos-active-card">
          <div className="stat-icon sos-color"><AlertOctagon size={24} /></div>
          <div><span>Active SOS</span><strong>{data?.activeSOSCount || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon warning-color"><ClipboardCheck size={24} /></div>
          <div><span>Pending Checklists</span><strong>{data?.pendingChecklistsCount || 0}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon sos-color"><AlertTriangle size={24} /></div>
          <div><span>Pending Hazards</span><strong>{data?.pendingHazardsCount || 0}</strong></div>
        </article>
      </div>

      <div className="dashboard-command-grid">
        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Supervisor Queue</h2>
            <span>Action</span>
          </div>
          <div className="priority-list">
            <div className="priority-item">
              <HardHat size={18} />
              <div>
                <strong>Gear readiness</strong>
                <p>{data?.availableEquipment || 0} available, {data?.underMaintenance || 0} under maintenance.</p>
              </div>
            </div>
            <div className="priority-item">
              <ClipboardCheck size={18} />
              <div>
                <strong>Checklist follow-up</strong>
                <p>{data?.pendingChecklistsCount || 0} worker checklist{(data?.pendingChecklistsCount || 0) === 1 ? '' : 's'} pending review.</p>
              </div>
            </div>
            <div className="priority-item">
              <AlertTriangle size={18} />
              <div>
                <strong>Hazard handling</strong>
                <p>{data?.pendingHazardsCount || 0} hazard report{(data?.pendingHazardsCount || 0) === 1 ? '' : 's'} waiting for action.</p>
              </div>
            </div>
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
                  <tr><td colSpan="4" className="empty">No hazards reported</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Recent Checklists</h2>
            <span>{data?.recentChecklists?.length || 0}</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Worker</th>
                  <th>Shift</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentChecklists && data.recentChecklists.length > 0 ? (
                  data.recentChecklists.map((c) => (
                    <tr key={c.id}>
                      <td>{c.workerName}</td>
                      <td>{c.shift || 'Day'}</td>
                      <td>
                        <span className={`badge status-${c.passed ? 'passed' : 'failed'}`}>
                          {c.passed ? 'PASSED' : 'FAILED'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="3" className="empty">No checklists submitted</td></tr>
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
