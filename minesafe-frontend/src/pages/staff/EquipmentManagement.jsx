import React, { useEffect, useState } from 'react';
import * as equipmentService from '../../services/equipmentService';
import Loader from '../../components/common/Loader';
import EquipmentForm from '../../components/staff/EquipmentForm';
import EquipmentTable from '../../components/staff/EquipmentTable';

const EquipmentManagement = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    type: 'PPE',
    serialNumber: '',
    status: 'AVAILABLE',
    condition: 'GOOD'
  });

  const fetchEquipment = async () => {
    try {
      const res = await equipmentService.getAllEquipment();
      setEquipment(res);
    } catch (err) {
      setError(err.message || 'Failed to load equipment list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await equipmentService.createEquipment(formData);
      setFormData({
        name: '',
        type: 'PPE',
        serialNumber: '',
        status: 'AVAILABLE',
        condition: 'GOOD'
      });
      fetchEquipment();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to register equipment');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) return;
    try {
      await equipmentService.deleteEquipment(id);
      fetchEquipment();
    } catch (err) {
      setError(err.message || 'Failed to delete equipment');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Register Safety Equipment</h2>
        </div>
        <EquipmentForm 
          formData={formData} 
          onChange={handleChange} 
          onSubmit={handleSubmit} 
        />
      </section>

      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Equipment Inventory</h2>
          <span>{equipment.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <EquipmentTable 
          equipment={equipment} 
          onDelete={handleDelete} 
        />
      </section>
    </div>

  );
};

export default EquipmentManagement;
