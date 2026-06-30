import React, { useEffect, useState } from 'react';
import * as userService from '../../services/userService';
import Loader from '../../components/common/Loader';
import { Plus } from 'lucide-react';
import WorkerTable from '../../components/admin/WorkerTable';

const ManageWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    name: '',
    contactNumber: '',
    designation: 'Miner',
    shift: 'Day',
    role: 'WORKER'
  });

  const fetchWorkers = async () => {
    try {
      const res = await userService.getAllUsers('WORKER');
      setWorkers(res);
    } catch (err) {
      setError(err.message || 'Failed to load workers list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await userService.createUser(formData);
      setFormData({
        username: '',
        email: '',
        password: '',
        name: '',
        contactNumber: '',
        designation: 'Miner',
        shift: 'Day',
        role: 'WORKER'
      });
      fetchWorkers();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create worker');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this worker?')) return;
    try {
      await userService.deleteUser(id);
      fetchWorkers();
    } catch (err) {
      setError(err.message || 'Failed to delete worker');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Add Miner</h2>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            Username *
            <input name="username" value={formData.username} onChange={handleChange} required />
          </label>
          <label className="field">
            Email *
            <input name="email" type="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label className="field">
            Password *
            <input name="password" type="password" value={formData.password} onChange={handleChange} required />
          </label>
          <label className="field">
            Full Name
            <input name="name" value={formData.name} onChange={handleChange} />
          </label>
          <label className="field">
            Contact
            <input name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
          </label>
          <label className="field">
            Designation
            <input name="designation" value={formData.designation} onChange={handleChange} />
          </label>
          <label className="field">
            Shift
            <select name="shift" value={formData.shift} onChange={handleChange}>
              <option value="Day">Day</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
            </select>
          </label>
          <button className="primary field wide" type="submit">
            <Plus size={16} /> Create Worker
          </button>
        </form>
      </section>

      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Registered Workers</h2>
          <span>{workers.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <WorkerTable workers={workers} onDelete={handleDelete} />
      </section>
    </div>
  );
};

export default ManageWorkers;
