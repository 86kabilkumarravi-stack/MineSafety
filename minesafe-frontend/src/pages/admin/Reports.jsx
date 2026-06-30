import React, { useEffect, useState } from 'react';
import * as checklistService from '../../services/checklistService';
import Loader from '../../components/common/Loader';
import ReportTable from '../../components/admin/ReportTable';

const Reports = () => {
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchChecklists = async () => {
      try {
        const res = await checklistService.getAllChecklists();
        setChecklists(res);
      } catch (err) {
        setError(err.message || 'Failed to load safety reports');
      } finally {
        setLoading(false);
      }
    };
    fetchChecklists();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Daily Safety Reports (Checklists)</h2>
          <span>{checklists.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <ReportTable checklists={checklists} />
      </section>
    </div>
  );
};

export default Reports;

