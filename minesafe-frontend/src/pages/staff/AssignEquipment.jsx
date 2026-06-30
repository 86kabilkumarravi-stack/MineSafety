import React, { useEffect, useState } from 'react';
import * as assignmentService from '../../services/assignmentService';
import * as userService from '../../services/userService';
import * as equipmentService from '../../services/equipmentService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';
import AssignmentForm from '../../components/staff/AssignmentForm';

const AssignEquipment = () => {
  const [assignments, setAssignments] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [availableGear, setAvailableGear] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    userId: '',
    equipmentId: '',
    remarks: ''
  });

  const loadData = async () => {
    try {
      const [allAssignments, allWorkers, allEquipment] = await Promise.all([
        assignmentService.getAllAssignments(),
        userService.getAllUsers('WORKER'),
        equipmentService.getAllEquipment()
      ]);
      setAssignments(allAssignments);
      setWorkers(allWorkers);
      setAvailableGear(allEquipment.filter((e) => e.status === 'AVAILABLE'));
    } catch (err) {
      setError(err.message || 'Failed to load assignment data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.userId || !formData.equipmentId) {
      setError('Please select both a worker and a piece of equipment');
      return;
    }
    try {
      await assignmentService.createAssignment({
        userId: Number(formData.userId),
        equipmentId: Number(formData.equipmentId),
        remarks: formData.remarks
      });
      setFormData({ userId: '', equipmentId: '', remarks: '' });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to assign equipment');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Assign Safety Gear</h2>
        </div>
        <AssignmentForm 
          workers={workers} 
          availableGear={availableGear} 
          formData={formData} 
          onChange={handleChange} 
          onSubmit={handleSubmit} 
        />
      </section>


      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Active Checkouts</h2>
          <span>{assignments.filter(a => a.status === 'ACTIVE').length}</span>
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
              </tr>
            </thead>
            <tbody>
              {assignments.filter(a => a.status === 'ACTIVE').length > 0 ? (
                assignments.filter(a => a.status === 'ACTIVE').map((a) => (
                  <tr key={a.id}>
                    <td>{a.userRealName || a.userName}</td>
                    <td>{a.equipmentName}</td>
                    <td>{a.equipmentSerialNumber}</td>
                    <td>{formatDateTime(a.assignedDate)}</td>
                    <td>{a.remarks || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="empty">No active checkouts</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AssignEquipment;
