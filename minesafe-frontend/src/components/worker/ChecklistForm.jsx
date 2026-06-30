import React from 'react';

const ChecklistForm = ({ formData, onChange, onSubmit }) => {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="field">
        Active Shift
        <select name="shift" value={formData.shift} onChange={onChange}>
          <option value="Day">Day</option>
          <option value="Evening">Evening</option>
          <option value="Night">Night</option>
        </select>
      </label>
      
      <div className="field wide" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
        <label className="toggle" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="gasLevelCheck" 
            checked={formData.gasLevelCheck} 
            onChange={onChange} 
          />
          <span>Gas levels inspected and within acceptable limits (O2, CO, CH4)</span>
        </label>
        
        <label className="toggle" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="ventilationCheck" 
            checked={formData.ventilationCheck} 
            onChange={onChange} 
          />
          <span>Ventilation systems operational at working face</span>
        </label>
        
        <label className="toggle" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="ppeCheck" 
            checked={formData.ppeCheck} 
            onChange={onChange} 
          />
          <span>All personal protective equipment (PPE) worn and functional</span>
        </label>
        
        <label className="toggle" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="equipmentCheck" 
            checked={formData.equipmentCheck} 
            onChange={onChange} 
          />
          <span>Assigned tools and machines pre-inspected without faults</span>
        </label>
        
        <label className="toggle" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="emergencyGearCheck" 
            checked={formData.emergencyGearCheck} 
            onChange={onChange} 
          />
          <span>Self-rescuer, torch, and emergency equipment secured</span>
        </label>
      </div>

      <label className="field wide">
        Observations / Comments
        <textarea 
          name="comments" 
          value={formData.comments} 
          onChange={onChange} 
          placeholder="e.g. Minor water leaking in Shaft 3, all okay." 
          rows="2" 
        />
      </label>

      <button className="primary field wide" type="submit" style={{ marginTop: '8px' }}>
        Submit Safety Checklist
      </button>
    </form>
  );
};

export default ChecklistForm;
