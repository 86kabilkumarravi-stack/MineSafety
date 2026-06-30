import React from 'react';
import { Trash2 } from 'lucide-react';

const WorkerTable = ({ workers, onDelete }) => {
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
          {workers.length > 0 ? (
            workers.map((w) => (
              <tr key={w.id}>
                <td>{w.username}</td>
                <td>{w.name || '-'}</td>
                <td>{w.email}</td>
                <td>{w.designation || '-'}</td>
                <td>{w.shift || 'Day'}</td>
                <td>
                  <button onClick={() => onDelete(w.id)} className="danger-small-btn" style={{ padding: '6px' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="empty">No workers registered</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default WorkerTable;
