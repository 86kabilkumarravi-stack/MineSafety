import React from 'react';
import { Plus } from 'lucide-react';

const HazardForm = ({ formData, onChange, onSubmit }) => {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="field">
        Hazard Title *
        <input 
          name="title" 
          value={formData.title} 
          onChange={onChange} 
          placeholder="e.g. Methane leak sensor fault" 
          required 
        />
      </label>
      <label className="field">
        Location *
        <input 
          name="location" 
          value={formData.location} 
          onChange={onChange} 
          placeholder="e.g. Tunnel 4 East Face" 
          required 
        />
      </label>
      <label className="field">
        Severity Level *
        <select name="severity" value={formData.severity} onChange={onChange} required>
          <option value="LOW">Low (Nuisance)</option>
          <option value="MEDIUM">Medium (Caution)</option>
          <option value="HIGH">High (High Risk)</option>
          <option value="CRITICAL">Critical (Immediate Danger)</option>
        </select>
      </label>
      
      <label className="field wide">
        Description of Danger *
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={onChange} 
          placeholder="Please describe the hazard in detail..." 
          rows="3" 
          required 
        />
      </label>

      <button className="primary field wide" type="submit" style={{ marginTop: '8px' }}>
        <Plus size={16} /> Submit Hazard Report
      </button>
    </form>
  );
};

export default HazardForm;
