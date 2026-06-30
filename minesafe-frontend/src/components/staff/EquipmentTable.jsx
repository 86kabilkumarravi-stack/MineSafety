import React from 'react';
import { Trash2 } from 'lucide-react';

const EquipmentTable = ({ equipment, onDelete }) => {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Serial Number</th>
            <th>Status</th>
            <th>Condition</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.length > 0 ? (
            equipment.map((e) => (
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>{e.type}</td>
                <td>{e.serialNumber}</td>
                <td>
                  <span className={`badge status-${e.status.toLowerCase()}`}>
                    {e.status}
                  </span>
                </td>
                <td>
                  <span className={`badge condition-${e.condition.toLowerCase()}`}>
                    {e.condition}
                  </span>
                </td>
                <td>
                  <button onClick={() => onDelete(e.id)} className="danger-small-btn" style={{ padding: '6px' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="empty">No equipment registered</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EquipmentTable;
