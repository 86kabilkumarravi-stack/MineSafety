import React, { useEffect, useState } from 'react';
import * as assignmentService from '../../services/assignmentService';
import Loader from '../../components/common/Loader';
import EquipmentCard from '../../components/worker/EquipmentCard';

const MyEquipment = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyAssignments = async () => {
      try {
        const res = await assignmentService.getMyAssignments();
        setAssignments(res.filter(a => a.status === 'ACTIVE'));
      } catch (err) {
        setError(err.message || 'Failed to load assigned equipment');
      } finally {
        setLoading(false);
      }
    };
    fetchMyAssignments();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>My Assigned Safety Gear</h2>
          <span>{assignments.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        
        <div className="equipment-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', padding: '16px' }}>
          {assignments.length > 0 ? (
            assignments.map((a) => (
              <EquipmentCard key={a.id} assignment={a} />
            ))
          ) : (
            <p className="empty" style={{ gridColumn: 'span 3', margin: 0 }}>You currently have no safety equipment checked out.</p>
          )}

        </div>
      </section>
    </div>
  );
};

export default MyEquipment;
