import React from 'react';
import { Plus } from 'lucide-react';

const EquipmentForm = ({ formData, onChange, onSubmit }) => {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="field">
        Equipment Name *
        <input 
          name="name" 
          value={formData.name} 
          onChange={onChange} 
          placeholder="e.g. Oxygen Self-Rescuer" 
          required 
        />
      </label>
      <label className="field">
        Type
        <select name="type" value={formData.type} onChange={onChange}>
          <option value="PPE">PPE</option>
          <option value="Gas Detector">Gas Detector</option>
          <option value="Respiratory">Respirator</option>
          <option value="Emergency Gear">Emergency Gear</option>
          <option value="Electronics">Electronics</option>
        </select>
      </label>
      <label className="field">
        Serial Number *
        <input 
          name="serialNumber" 
          value={formData.serialNumber} 
          onChange={onChange} 
          placeholder="e.g. SN-OSR-9011" 
          required 
        />
      </label>
      <label className="field">
        Status
        <select name="status" value={formData.status} onChange={onChange}>
          <option value="AVAILABLE">Available</option>
          <option value="UNDER_MAINTENANCE">Under Maintenance</option>
        </select>
      </label>
      <label className="field">
        Condition
        <select name="condition" value={formData.condition} onChange={onChange}>
          <option value="GOOD">Good</option>
          <option value="FAULTY">Faulty</option>
          <option value="NEEDS_SERVICE">Needs Service</option>
        </select>
      </label>
      <button className="primary field wide" type="submit">
        <Plus size={16} /> Register Equipment
      </button>
    </form>
  );
};

export default EquipmentForm;
