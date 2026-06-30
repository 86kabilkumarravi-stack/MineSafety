import React from 'react';
import { HardHat } from 'lucide-react';
import { formatDateTime } from '../../utils/helpers';

const EquipmentCard = ({ assignment }) => {
  return (
    <div 
      className="card-glass" 
      style={{ 
        padding: '16px', 
        border: '1px solid var(--border)', 
        borderRadius: '8px', 
        display: 'flex', 
        gap: '12px', 
        alignItems: 'flex-start' 
      }}
    >
      <div 
        className="stat-icon equip-color" 
        style={{ 
          width: '40px', 
          height: '40px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          borderRadius: '8px',
          flexShrink: 0
        }}
      >
        <HardHat size={20} />
      </div>
      <div>
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>{assignment.equipmentName}</h3>
        <p style={{ margin: '4px 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
          Serial: {assignment.equipmentSerialNumber}
        </p>
        <p style={{ margin: '4px 0', fontSize: '11px', color: 'var(--text-muted)' }}>
          Issued: {formatDateTime(assignment.assignedDate)}
        </p>
        {assignment.remarks && (
          <p style={{ margin: '8px 0 0 0', fontSize: '12px', fontStyle: 'italic' }}>
            <strong>Note:</strong> {assignment.remarks}
          </p>
        )}
      </div>
    </div>
  );
};

export default EquipmentCard;
