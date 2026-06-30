import React, { useEffect, useState } from 'react';
import * as userService from '../../services/userService';
import Loader from '../../components/common/Loader';
import { Plus, Search, Filter, Edit, Trash2, Shield, Users, UserCheck, X } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    contactNumber: '',
    designation: '',
    shift: 'Day',
    role: 'WORKER',
    isActive: true
  });

  const fetchUsers = async () => {
    try {
      const res = await userService.getAllUsers();
      setUsers(res);
    } catch (err) {
      setError(err.message || 'Failed to load user database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleEditClick = (user) => {
    setError('');
    setSuccess('');
    setIsEditing(true);
    setEditingUserId(user.id);
    setFormData({
      username: user.username,
      email: user.email,
      password: '', // Keep blank unless resetting
      fullName: user.fullName || user.name || '',
      contactNumber: user.contactNumber || '',
      designation: user.designation || '',
      shift: user.shift || 'Day',
      role: user.roleName.replace('ROLE_', ''),
      isActive: user.isActive !== undefined ? user.isActive : (user.status === 'ACTIVE')
    });
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditingUserId(null);
    setFormData({
      username: '',
      email: '',
      password: '',
      fullName: '',
      contactNumber: '',
      designation: '',
      shift: 'Day',
      role: 'WORKER',
      isActive: true
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (isEditing) {
        // Update user
        const updatePayload = {
          fullName: formData.fullName,
          name: formData.fullName, // back-compat
          email: formData.email,
          contactNumber: formData.contactNumber,
          designation: formData.designation,
          shift: formData.shift,
          roleName: 'ROLE_' + formData.role,
          isActive: formData.isActive,
          status: formData.isActive ? 'ACTIVE' : 'INACTIVE'
        };
        await userService.updateUser(editingUserId, updatePayload);
        setSuccess('User updated successfully!');
      } else {
        // Create user
        const createPayload = {
          username: formData.username,
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
          name: formData.fullName, // back-compat
          contactNumber: formData.contactNumber,
          designation: formData.designation,
          shift: formData.shift,
          role: 'ROLE_' + formData.role
        };
        await userService.createUser(createPayload);
        setSuccess('New user account created successfully!');
      }
      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Operation failed');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to permanently delete user account: ${name}?`)) return;
    setError('');
    setSuccess('');
    try {
      await userService.deleteUser(id);
      setSuccess('User deleted successfully!');
      fetchUsers();
      if (isEditing && editingUserId === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message || 'Failed to delete user');
    }
  };

  // Filter and search logic
  const filteredUsers = users.filter((user) => {
    const matchesSearch = 
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user.fullName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const userRole = user.roleName.replace('ROLE_', '');
    const matchesRole = roleFilter === 'ALL' || userRole === roleFilter;

    const userIsActive = user.isActive !== undefined ? user.isActive : (user.status === 'ACTIVE');
    const matchesStatus = 
      statusFilter === 'ALL' || 
      (statusFilter === 'ACTIVE' && userIsActive) ||
      (statusFilter === 'INACTIVE' && !userIsActive);

    return matchesSearch && matchesRole && matchesStatus;
  });

  // Stats calculation
  const totalCount = users.length;
  const adminCount = users.filter(u => u.roleName === 'ROLE_ADMIN').length;
  const staffCount = users.filter(u => u.roleName === 'ROLE_STAFF').length;
  const workerCount = users.filter(u => u.roleName === 'ROLE_WORKER').length;

  if (loading) return <Loader />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Stat Grid */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div className="stat panel card-glass">
          <div className="stat-icon equip-color"><Users size={20} /></div>
          <div>
            <span>Total Accounts</span>
            <strong>{totalCount}</strong>
          </div>
        </div>
        <div className="stat panel card-glass">
          <div className="stat-icon staff-color"><Shield size={20} /></div>
          <div>
            <span>System Admins</span>
            <strong>{adminCount}</strong>
          </div>
        </div>
        <div className="stat panel card-glass">
          <div className="stat-icon warning-color"><Users size={20} /></div>
          <div>
            <span>Supervisors (Staff)</span>
            <strong>{staffCount}</strong>
          </div>
        </div>
        <div className="stat panel card-glass">
          <div className="stat-icon success-color"><UserCheck size={20} /></div>
          <div>
            <span>Miners (Workers)</span>
            <strong>{workerCount}</strong>
          </div>
        </div>
      </div>

      <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          
          {/* Form & List Container */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
            
            {/* User Form Panel (Create / Edit) */}
            <section className="panel card-glass">
              <div className="panel-head">
                <h2>{isEditing ? `Edit User: ${formData.username}` : 'Create User Account'}</h2>
                {isEditing && (
                  <button onClick={resetForm} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                )}
              </div>
              <form className="form-grid" onSubmit={handleSubmit} style={{ gap: '12px' }} autoComplete="off">
                {/* Fake inputs to prevent browser autofill and 'Manage Passwords' popups */}
                <input
                  type="text"
                  name="fake-username-prevent-autofill"
                  autoComplete="off"
                  tabIndex="-1"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                />
                <input
                  type="password"
                  name="fake-password-prevent-autofill"
                  autoComplete="new-password"
                  tabIndex="-1"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                />
                
                {!isEditing && (
                  <label className="field">
                    Username *
                    <input 
                      name="username" 
                      value={formData.username} 
                      onChange={handleChange} 
                      required 
                      placeholder="Enter unique username"
                      autoComplete="off"
                    />
                  </label>
                )}
                <label className="field">
                  Email Address *
                  <input 
                    name="email" 
                    type="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    placeholder="name@minesafe.com"
                    autoComplete="off"
                  />
                </label>
                {!isEditing && (
                  <label className="field">
                    Password *
                    <input 
                      name="password" 
                      type="password" 
                      value={formData.password} 
                      onChange={handleChange} 
                      required 
                      placeholder="Password (min 6 chars)"
                      autoComplete="new-password"
                    />
                  </label>
                )}
                <label className="field">
                  Full Name *
                  <input 
                    name="fullName" 
                    value={formData.fullName} 
                    onChange={handleChange} 
                    required 
                    placeholder="First and Last name"
                  />
                </label>
                <label className="field">
                  Contact Number
                  <input 
                    name="contactNumber" 
                    value={formData.contactNumber} 
                    onChange={handleChange} 
                    placeholder="e.g. +1 555-0100"
                  />
                </label>
                <label className="field">
                  Designation
                  <input 
                    name="designation" 
                    value={formData.designation} 
                    onChange={handleChange} 
                    placeholder="e.g. Heavy Machine Operator"
                  />
                </label>
                <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                  <label className="field" style={{ flex: 1 }}>
                    Role *
                    <select name="role" value={formData.role} onChange={handleChange} required>
                      <option value="WORKER">Worker (Miner)</option>
                      <option value="STAFF">Staff (Supervisor)</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </label>
                  <label className="field" style={{ flex: 1 }}>
                    Shift
                    <select name="shift" value={formData.shift} onChange={handleChange}>
                      <option value="Day">Day</option>
                      <option value="Evening">Evening</option>
                      <option value="Night">Night</option>
                    </select>
                  </label>
                </div>

                {isEditing && (
                  <label className="field" style={{ flexDirection: 'row', gap: '8px', alignItems: 'center', margin: '8px 0', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      name="isActive" 
                      checked={formData.isActive} 
                      onChange={handleChange}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                    <span>Account Active / Enabled</span>
                  </label>
                )}

                <button className="primary field wide" type="submit" style={{ marginTop: '8px' }}>
                  {isEditing ? 'Save Changes' : 'Create Account'}
                </button>
              </form>
            </section>

            {/* User List Panel */}
            <section className="panel card-glass" style={{ gridColumn: 'span 2' }}>
              <div className="panel-head" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2>User Database</h2>
                  <span>{filteredUsers.length} listed</span>
                </div>
                
                {/* Search & Filters */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                  <div className="field" style={{ flex: '2 1 200px', position: 'relative' }}>
                    <input 
                      value={searchQuery} 
                      onChange={(e) => setSearchQuery(e.target.value)} 
                      placeholder="Search username, name, email..."
                      style={{ paddingLeft: '38px' }}
                    />
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  </div>
                  <div className="field" style={{ flex: '1 1 120px' }}>
                    <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                      <option value="ALL">All Roles</option>
                      <option value="ADMIN">Admins Only</option>
                      <option value="STAFF">Supervisors Only</option>
                      <option value="WORKER">Workers Only</option>
                    </select>
                  </div>
                  <div className="field" style={{ flex: '1 1 120px' }}>
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                      <option value="ALL">All Status</option>
                      <option value="ACTIVE">Active Only</option>
                      <option value="INACTIVE">Inactive Only</option>
                    </select>
                  </div>
                </div>
              </div>

              {error && <div className="notice error-msg">{error}</div>}
              {success && <div className="notice success-msg">{success}</div>}

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>User Info</th>
                      <th>Role</th>
                      <th>Designation</th>
                      <th>Shift</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((u) => {
                        const userRole = u.roleName.replace('ROLE_', '');
                        const userIsActive = u.isActive !== undefined ? u.isActive : (u.status === 'ACTIVE');
                        return (
                          <tr key={u.id}>
                            <td>
                              <div style={{ fontWeight: 600 }}>{u.fullName || u.name || '-'}</div>
                              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>@{u.username}</div>
                              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{u.email}</div>
                            </td>
                            <td>
                              <span className={`badge ${
                                userRole === 'ADMIN' ? 'severity-high' : 
                                userRole === 'STAFF' ? 'severity-medium' : 'status-active'
                              }`} style={{ fontSize: '10px' }}>
                                {userRole}
                              </span>
                            </td>
                            <td>{u.designation || '-'}</td>
                            <td>{u.shift || 'Day'}</td>
                            <td>
                              <span className={`badge ${userIsActive ? 'status-active' : 'severity-high'}`}>
                                {userIsActive ? 'Active' : 'Disabled'}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button 
                                  onClick={() => handleEditClick(u)} 
                                  className="primary-small-btn" 
                                  style={{ padding: '6px' }}
                                  title="Edit User Details"
                                >
                                  <Edit size={14} />
                                </button>
                                <button 
                                  onClick={() => handleDelete(u.id, u.fullName || u.username)} 
                                  className="danger-small-btn" 
                                  style={{ padding: '6px' }}
                                  title="Delete User"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" className="empty">No matching users found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

          </div>
        </div>
      </div>
      
    </div>
  );
};

export default UserManagement;
