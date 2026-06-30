import React, { useEffect, useState } from 'react';
import * as equipmentService from '../../services/equipmentService';
import Loader from '../../components/common/Loader';
import { HardHat, CheckCircle, AlertTriangle } from 'lucide-react';

const EquipmentAnalytics = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const res = await equipmentService.getAllEquipment();
        setEquipment(res);
      } catch (err) {
        setError(err.message || 'Failed to load equipment data');
      } finally {
        setLoading(false);
      }
    };
    fetchEquipment();
  }, []);

  if (loading) return <Loader />;

  const stats = {
    total: equipment.length,
    available: equipment.filter((e) => e.status === 'AVAILABLE').length,
    assigned: equipment.filter((e) => e.status === 'ASSIGNED').length,
    maintenance: equipment.filter((e) => e.status === 'UNDER_MAINTENANCE').length
  };

  return (
    <div className="dashboard-content">
      {error && <div className="notice error-msg">{error}</div>}
      
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <article className="stat card-glass">
          <div className="stat-icon equip-color"><HardHat size={24} /></div>
          <div><span>Total Gear</span><strong>{stats.total}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon success-color"><CheckCircle size={24} /></div>
          <div><span>Available</span><strong>{stats.available}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon staff-color"><HardHat size={24} /></div>
          <div><span>Checked Out</span><strong>{stats.assigned}</strong></div>
        </article>
        <article className="stat card-glass">
          <div className="stat-icon warning-color"><AlertTriangle size={24} /></div>
          <div><span>Under Service</span><strong>{stats.maintenance}</strong></div>
        </article>
      </div>

      <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
        <section className="panel card-glass">
          <div className="panel-head">
            <h2>Detailed Inventory Status</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Equipment Name</th>
                  <th>Type</th>
                  <th>Serial Number</th>
                  <th>Status</th>
                  <th>Condition</th>
                </tr>
              </thead>
              <tbody>
                {equipment.length > 0 ? (
                  equipment.map((e) => (
                    <tr key={e.id}>
                      <td>{e.name}</td>
                      <td>{e.type}</td>
                      <td>{e.serialNumber}</td>
                      <td>
                        <span className={`badge status-${e.status.toLowerCase()}`}>
                          {e.status}
                        </span>
                      </td>
                      <td>
                        <span className={`badge condition-${(e.condition || 'GOOD').toLowerCase()}`}>
                          {e.condition || 'GOOD'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="empty">No equipment found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EquipmentAnalytics;
