import React from 'react';
import { Plus } from 'lucide-react';

const AssignmentForm = ({ workers, availableGear, formData, onChange, onSubmit }) => {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="field">
        Select Worker *
        <select name="userId" value={formData.userId} onChange={onChange} required>
          <option value="">Select Worker</option>
          {workers.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name || w.username} ({w.designation})
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Select Equipment *
        <select name="equipmentId" value={formData.equipmentId} onChange={onChange} required>
          <option value="">Select Available Gear</option>
          {availableGear.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name} - {g.serialNumber}
            </option>
          ))}
        </select>
      </label>
      <label className="field wide">
        Remarks / Instructions
        <input 
          name="remarks" 
          value={formData.remarks} 
          onChange={onChange} 
          placeholder="e.g. Inspect seal before use" 
        />
      </label>
      <button className="primary field wide" type="submit">
        <Plus size={16} /> Assign Gear
      </button>
    </form>
  );
};

export default AssignmentForm;
