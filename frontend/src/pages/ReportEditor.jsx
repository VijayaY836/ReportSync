import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import api from '../api';

const SECTIONS_CONFIG = [
  { id: 'generalPoints', title: '1. General Points', fields: [{ name: 'description', type: 'text', label: 'Description' }] },
  { id: 'facultyJoinedRelieved', title: '2. Faculty Joined / Relieved', fields: [
    { name: 'facultyName', type: 'text', label: 'Faculty Name' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'designation', type: 'text', label: 'Designation' },
    { name: 'dateOfJoining', type: 'date', label: 'Date of Joining' },
    { name: 'dateOfRelieving', type: 'date', label: 'Date of Relieving', required: false },
  ] },
  { id: 'facultyAchievements', title: '3. Faculty Achievements', fields: [
    { name: 'facultyName', type: 'text', label: 'Faculty Name(s)' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'details', type: 'text', label: 'Details of Achievement' },
    { name: 'date', type: 'date', label: 'Date' }
  ] },
  { id: 'studentAchievements', title: '4. Student Achievements', fields: [
    { name: 'studentName', type: 'text', label: 'Student Name(s)' },
    { name: 'rollNo', type: 'text', label: 'Roll No.' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'details', type: 'text', label: 'Details of Achievement' },
    { name: 'date', type: 'date', label: 'Date' }
  ] },
  { id: 'departmentAchievements', title: '5. Department Achievements', fields: [
    { name: 'details', type: 'text', label: 'Details' },
    { name: 'date', type: 'date', label: 'Date' }
  ] },
  { id: 'facultyEventsConducted', title: '6. Faculty Events Conducted', fields: [
    { name: 'eventName', type: 'text', label: 'Event Name' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'resourcePerson', type: 'text', label: 'Details of Resource Person' },
    { name: 'coordinator', type: 'text', label: 'Coordinator Name' },
    { name: 'noOfFaculty', type: 'number', label: 'No. of Faculty' },
    { name: 'fromDate', type: 'date', label: 'From Date' },
    { name: 'toDate', type: 'date', label: 'To Date' }
  ] },
  { id: 'studentEventsConducted', title: '7. Student Events Conducted', fields: [
    { name: 'eventName', type: 'text', label: 'Event Name' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'resourcePerson', type: 'text', label: 'Details of Resource Person' },
    { name: 'coordinator', type: 'text', label: 'Coordinator Name' },
    { name: 'noOfStudents', type: 'number', label: 'No. of Students' },
    { name: 'fromDate', type: 'date', label: 'From Date' },
    { name: 'toDate', type: 'date', label: 'To Date' }
  ] },
  { id: 'nonTechnicalEventsConducted', title: '8. Non-Technical Events Conducted', fields: [
    { name: 'eventName', type: 'text', label: 'Event Name' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'resourcePerson', type: 'text', label: 'Details of Resource Person' },
    { name: 'coordinator', type: 'text', label: 'Coordinator Name' },
    { name: 'noOfStudents', type: 'number', label: 'No. of Students' },
    { name: 'fromDate', type: 'date', label: 'From Date' },
    { name: 'toDate', type: 'date', label: 'To Date' }
  ] },
  { id: 'industryCollegeVisits', title: '9. Industry/Colleges Visit', fields: [
    { name: 'industryName', type: 'text', label: 'Industry & Location' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'coordinator', type: 'text', label: 'Coordinator Name' },
    { name: 'noOfStudents', type: 'number', label: 'No. of Students' },
    { name: 'fromDate', type: 'date', label: 'From Date' },
    { name: 'toDate', type: 'date', label: 'To Date' }
  ] },
  { id: 'hackathonParticipation', title: '10. Hackathon/External Event Participation', fields: [
    { name: 'eventName', type: 'text', label: 'Event Name' },
    { name: 'organizer', type: 'text', label: 'Organizer' },
    { name: 'mentor', type: 'text', label: 'Mentor' },
    { name: 'noOfStudents', type: 'number', label: 'Student Count' }
  ] },
  { id: 'facultyFdpCertification', title: '11. Faculty FDP/Certification', fields: [
    { name: 'facultyName', type: 'text', label: 'Faculty Name' },
    { name: 'certificationName', type: 'text', label: 'Certification Name' },
    { name: 'duration', type: 'text', label: 'Duration' }
  ] },
  { id: 'facultyVisits', title: '12. Faculty visits', fields: [
    { name: 'facultyName', type: 'text', label: 'Faculty Name' },
    { name: 'collegeIndustryVisited', type: 'text', label: 'College/Industry Visited' },
    { name: 'date', type: 'date', label: 'Date' }
  ] },
  { id: 'patentsPublished', title: '13. Patents published', fields: [
    { name: 'title', type: 'text', label: 'Title' },
    { name: 'applicationNo', type: 'text', label: 'Application No' },
    { name: 'publicationDate', type: 'date', label: 'Publication Date' }
  ] },
  { id: 'vedicPrograms', title: '14. VEDIC programs', fields: [
    { name: 'programName', type: 'text', label: 'Program Name' },
    { name: 'location', type: 'text', label: 'Location' },
    { name: 'noOfParticipants', type: 'number', label: 'Participants' }
  ] },
  { id: 'placements', title: '15. Placements', fields: [
    { name: 'companyName', type: 'text', label: 'Company Name' },
    { name: 'department', type: 'text', label: 'Department' },
    { name: 'noOfStudents', type: 'number', label: 'No. of Students' },
    { name: 'package', type: 'text', label: 'Package' }
  ] },
  { id: 'mousSigned', title: '16. MoUs signed', fields: [
    { name: 'organizationName', type: 'text', label: 'Org Name' },
    { name: 'signingDate', type: 'date', label: 'Signing Date' },
    { name: 'validityPeriod', type: 'text', label: 'Validity Period' },
    { name: 'purpose', type: 'text', label: 'Purpose' }
  ] },
  { id: 'skillDevelopmentPrograms', title: '17. Skill development programs', fields: [
    { name: 'topic', type: 'text', label: 'Topic' },
    { name: 'coordinator', type: 'text', label: 'Coordinator' },
    { name: 'sessions', type: 'number', label: 'No. Sessions' },
    { name: 'noOfStudents', type: 'number', label: 'No. Students' }
  ] }
];

export default function ReportEditor({ user }) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isViewOnly = user.role === 'Admin' || searchParams.get('view') === 'true';

  const [report, setReport] = useState(null);
  const [activeTab, setActiveTab] = useState(SECTIONS_CONFIG[0].id);
  const [formData, setFormData] = useState({});
  const [editingEntryId, setEditingEntryId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitFeedback, setSubmitFeedback] = useState(false);
  const fileInputRef = React.useRef(null);

  useEffect(() => {
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      const { data } = await api.get(`/reports/${id}`);
      setReport(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const form = new FormData();
      form.append('file', file);
      try {
        const { data } = await api.post('/upload', form);
        setFormData({ ...formData, proofFileUrl: data.url });
      } catch (err) {
        console.error('Upload failed', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/reports/${id}/sections/${activeTab}`, {
        entryId: editingEntryId,
        data: { ...formData, submittedBy: user._id }
      });
      setFormData({});
      setEditingEntryId(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      fetchReport(); // Refresh data
    } catch (err) {
      console.error('Submit failed', err);
    }
  };

  const handleEdit = (entry) => {
    setFormData(entry);
    setEditingEntryId(entry._id);
    if (fileInputRef.current) fileInputRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (entryId) => {
    try {
      await api.delete(`/reports/${id}/sections/${activeTab}/${entryId}`);
      fetchReport();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const handleCompleteReport = async () => {
    try {
      await api.patch(`/reports/${id}/status`, { status: 'Approved' });
      fetchReport();
      setSubmitFeedback(true);
      setTimeout(() => setSubmitFeedback(false), 3000);
    } catch (err) {
      console.error('Failed to submit report', err);
    }
  };

  if (loading || !report) return <div>Loading...</div>;

  const currentSectionConfig = SECTIONS_CONFIG.find(s => s.id === activeTab);
  const currentEntries = report[activeTab] || [];

  return (
    <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
      <div style={{ width: '300px', flexShrink: 0, overflowY: 'auto' }}>
        <h3 style={{ marginBottom: '16px' }}>Sections</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {SECTIONS_CONFIG.map(section => {
            const entryCount = report[section.id]?.length || 0;
            const completed = entryCount > 0;
            return (
              <button
                key={section.id}
                onClick={() => { setActiveTab(section.id); setFormData({}); setEditingEntryId(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                style={{
                  textAlign: 'left',
                  padding: '12px',
                  background: activeTab === section.id ? 'var(--primary)' : 'var(--surface)',
                  color: activeTab === section.id ? 'white' : 'var(--text-main)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{section.title}</span>
                {completed && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></span>}
              </button>
            );
          })}
        </div>
        
        {!isViewOnly && (
          <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
            <button className="btn" style={{ width: '100%', background: submitFeedback ? '#059669' : 'var(--success)', color: 'white', padding: '14px', fontSize: '1rem', transition: 'all 0.3s ease' }} onClick={handleCompleteReport}>
              {submitFeedback ? '✅ Final Report Submitted!' : 'Final Submission'}
            </button>
          </div>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ marginBottom: 0 }}>{currentSectionConfig.title}</h2>
            {report.status === 'Approved' && <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>✅ Report Submitted</span>}
          </div>
          {!isViewOnly && (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {currentSectionConfig.fields.map(field => (
                  <div key={field.name} className="form-group">
                    <label className="form-label">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      className="form-input"
                      value={formData[field.name] || ''}
                      onChange={handleInputChange}
                      required={field.required !== false}
                    />
                  </div>
                ))}
              </div>
              
              <div className="form-group" style={{ marginTop: '16px' }}>
                <label className="form-label">Proof / Document {formData.proofFileUrl ? '(Attached)' : '(Required)'}</label>
                <input type="file" ref={fileInputRef} className="form-input" onChange={handleFileChange} required={!formData.proofFileUrl} />
                {formData.proofFileUrl && <span style={{ color: 'var(--success)', fontSize: '0.85rem', marginLeft: '10px' }}>File Found ✅</span>}
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button type="submit" className="btn btn-primary">{editingEntryId ? 'Update Row Entry' : '+ Save Input to Table'}</button>
                {editingEntryId && (
                  <button type="button" className="btn btn-secondary" onClick={() => { setFormData({}); setEditingEntryId(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}>Cancel Edit</button>
                )}
              </div>
            </form>
          )}
        </div>

        <div className="glass-panel">
          <h3>Current Entries ({currentEntries.length})</h3>
          {currentEntries.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No completed entries for this section.</p>
          ) : (
            <div style={{ overflowX: 'auto', marginTop: '16px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th>#</th>
                    {currentSectionConfig.fields.map(f => <th key={f.name} style={{ padding: '8px' }}>{f.label}</th>)}
                    <th style={{ padding: '8px' }}>Proof</th>
                    <th style={{ padding: '8px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentEntries.map((entry, idx) => (
                    <tr key={entry._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 8px' }}>{idx + 1}</td>
                      {currentSectionConfig.fields.map(f => (
                        <td key={f.name} style={{ padding: '12px 8px' }}>{entry[f.name]}</td>
                      ))}
                      <td style={{ padding: '12px 8px' }}>
                        {entry.proofFileUrl && <a href={`http://localhost:5000${entry.proofFileUrl}`} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>View</a>}
                      </td>
                      <td style={{ padding: '12px 8px' }}>
                        {!isViewOnly && (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button onClick={() => handleEdit(entry)} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Edit</button>
                            <button onClick={() => handleDelete(entry._id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Delete</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
