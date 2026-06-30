import React, { useEffect, useState } from 'react';
import * as assignmentService from '../../services/assignmentService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';
import { CheckCircle } from 'lucide-react';

const ReturnEquipment = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAssignments = async () => {
    try {
      const res = await assignmentService.getAllAssignments();
      setAssignments(res.filter((a) => a.status === 'ACTIVE'));
    } catch (err) {
      setError(err.message || 'Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleReturn = async (id) => {
    setError('');
    try {
      await assignmentService.returnEquipment(id);
      fetchAssignments();
    } catch (err) {
      setError(err.message || 'Failed to return equipment');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Pending Returns</h2>
          <span>{assignments.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Equipment Name</th>
                <th>Serial Number</th>
                <th>Assigned Date</th>
                <th>Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.length > 0 ? (
                assignments.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.userRealName || a.userName}</strong></td>
                    <td>{a.equipmentName}</td>
                    <td>{a.equipmentSerialNumber}</td>
                    <td>{formatDateTime(a.assignedDate)}</td>
                    <td>{a.remarks || '-'}</td>
                    <td>
                      <button onClick={() => handleReturn(a.id)} className="success-small-btn" style={{ display: 'inline-flex', alignItems: 'center' }}>
                        <CheckCircle size={14} style={{ marginRight: '4px' }} /> Return
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="empty">No gear checked out currently</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ReturnEquipment;
