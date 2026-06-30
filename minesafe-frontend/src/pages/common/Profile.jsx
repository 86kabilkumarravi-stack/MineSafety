import React, { useEffect, useState } from 'react';
import * as userService from '../../services/userService';
import Loader from '../../components/common/Loader';
import { User, Shield, Phone, Mail } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const fetchProfile = async () => {
    try {
      const res = await userService.getProfile();
      setProfile(res);
      setContactNumber(res.contactNumber || '');
      setName(res.name || '');
      setEmail(res.email || '');
    } catch (err) {
      setError(err.message || 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await userService.updateUser(profile.id, {
        name,
        email,
        contactNumber
      });
      setSuccess('Profile updated successfully!');
      fetchProfile();
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    }
  };

  if (loading) return <Loader />;

  const displayRole = profile?.roleName?.replace("ROLE_", "");

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>My Profile</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div className="stat-icon staff-color" style={{ width: '48px', height: '48px' }}><User size={24} /></div>
            <div>
              <h3 style={{ margin: 0 }}>{profile?.username}</h3>
              <p style={{ margin: '4px 0', color: 'var(--text-secondary)' }}>{profile?.designation || displayRole}</p>
            </div>
          </div>
          <hr style={{ border: '1px solid var(--border)' }} />
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={16} /> {profile?.email}</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Shield size={16} /> Role: {displayRole}</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={16} /> Contact: {profile?.contactNumber || 'None'}</p>
          {profile?.shift && (
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>🕒 Active Shift: {profile?.shift}</p>
          )}
        </div>
      </section>

      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Update Profile Info</h2>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          {error && <div className="notice error-msg field wide">{error}</div>}
          {success && <div className="notice success-msg field wide">{success}</div>}
          
          <label className="field">
            Full Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="field">
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            Contact Number
            <input value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
          </label>
          <button className="primary field wide" type="submit">
            Save Profile
          </button>
        </form>
      </section>
    </div>
  );
};

export default Profile;
