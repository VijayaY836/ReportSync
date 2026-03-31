import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Dashboard({ user }) {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const query = user.role === 'Admin' ? '' : `?department=${user.department}`;
      const { data } = await api.get(`/reports${query}`);
      setReports(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createReport = async () => {
    const start = new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    try {
      const { data } = await api.post('/reports', {
        weekStartDate: start,
        weekEndDate: end,
        department: user.department || 'CSE'
      });
      navigate(`/report/${data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Dashboard</h1>
        {user.role !== 'Admin' && (
          <button className="btn btn-primary" onClick={createReport}>+ New Weekly Report</button>
        )}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginTop: '24px' }}>
        {reports.map(report => {
          const SECTIONS = ['generalPoints', 'facultyJoinedRelieved', 'facultyAchievements', 'studentAchievements', 'departmentAchievements', 'facultyEventsConducted', 'studentEventsConducted', 'nonTechnicalEventsConducted', 'industryCollegeVisits', 'hackathonParticipation', 'facultyFdpCertification', 'facultyVisits', 'patentsPublished', 'vedicPrograms', 'placements', 'mousSigned', 'skillDevelopmentPrograms'];
          
          let filledSections = 0;
          let totalEntries = 0;
          let userContributions = 0;

          SECTIONS.forEach(sec => {
            const currentEntries = report[sec] || [];
            if (currentEntries.length > 0) filledSections++;
            totalEntries += currentEntries.length;
            currentEntries.forEach(entry => {
              const submitterId = entry.submittedBy?._id || entry.submittedBy;
              if (submitterId === user._id) userContributions++;
            });
          });

          return (
            <div key={report._id} className="glass-panel" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }} onClick={() => navigate(`/report/${report._id}`)}>
              <h3>Week of {new Date(report.weekStartDate).toLocaleDateString()}</h3>
              <p className="text-muted">Department: <strong style={{ color: 'white' }}>{report.department}</strong></p>
              <p className="text-muted">Status: <strong style={{ color: report.status === 'Approved' ? 'var(--success)' : 'var(--primary)' }}>{report.status}</strong></p>
              
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px', marginTop: '12px', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}><span>Sections Completed:</span> <strong>{filledSections}/17</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}><span>Total Entries:</span> <strong>{totalEntries}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--primary)' }}>Your Contributions:</span> <strong>{userContributions}</strong></div>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button className="btn btn-secondary" style={{ flex: 1, padding: '8px' }} onClick={(e) => { e.stopPropagation(); navigate(`/report/${report._id}?view=true`); }}>View</button>
                {user.role !== 'Admin' && (
                  <button className="btn btn-primary" style={{ flex: 1, padding: '8px' }} onClick={(e) => { e.stopPropagation(); navigate(`/report/${report._id}`); }}>Edit Data</button>
                )}
                <button className="btn" style={{ flex: '1 1 100%', padding: '8px', background: 'var(--success)', color: 'white', marginTop: '4px' }} onClick={(e) => { e.stopPropagation(); navigate(`/preview/${report._id}`); }}>Download PDF</button>
              </div>
            </div>
          );
        })}
      </div>
      {reports.length === 0 && (
          <p style={{ color: 'var(--text-muted)' }}>No reports found. Create a new one to get started.</p>
      )}
    </div>
  );
}
