import React from 'react';
import { Trash2 } from 'lucide-react';

const StaffTable = ({ staff, onDelete }) => {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Name</th>
            <th>Email</th>
            <th>Designation</th>
            <th>Shift</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {staff.length > 0 ? (
            staff.map((s) => (
              <tr key={s.id}>
                <td>{s.username}</td>
                <td>{s.name || '-'}</td>
                <td>{s.email}</td>
                <td>{s.designation || '-'}</td>
                <td>{s.shift || 'Day'}</td>
                <td>
                  <button onClick={() => onDelete(s.id)} className="danger-small-btn" style={{ padding: '6px' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="empty">No staff members found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StaffTable;
