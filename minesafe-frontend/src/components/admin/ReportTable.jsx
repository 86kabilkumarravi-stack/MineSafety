import React from 'react';
import { formatDate } from '../../utils/helpers';

const ReportTable = ({ checklists }) => {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Worker</th>
            <th>Date</th>
            <th>Shift</th>
            <th>Gas Check</th>
            <th>Ventilation</th>
            <th>PPE</th>
            <th>Equipment</th>
            <th>Emergency Gear</th>
            <th>Status</th>
            <th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {checklists.length > 0 ? (
            checklists.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.workerName}</strong></td>
                <td>{formatDate(c.date)}</td>
                <td>{c.shift || 'Day'}</td>
                <td>{c.gasLevelCheck ? '✔️ OK' : '❌ Fail'}</td>
                <td>{c.ventilationCheck ? '✔️ OK' : '❌ Fail'}</td>
                <td>{c.ppeCheck ? '✔️ OK' : '❌ Fail'}</td>
                <td>{c.equipmentCheck ? '✔️ OK' : '❌ Fail'}</td>
                <td>{c.emergencyGearCheck ? '✔️ OK' : '❌ Fail'}</td>
                <td>
                  <span className={`badge status-${c.passed ? 'resolved' : 'open'}`}>
                    {c.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </td>
                <td>{c.comments || '-'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10" className="empty">No safety checklists submitted</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportTable;
