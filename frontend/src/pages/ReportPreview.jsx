import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const SECTIONS_CONFIG = [
  { id: 'generalPoints', title: '1. General Points', fields: [{ name: 'description', type: 'text', label: 'Description' }] },
  { id: 'facultyJoinedRelieved', title: '2. Faculty Joined / Relieved', fields: [ { name: 'facultyName', label: 'Faculty Name' }, { name: 'department', label: 'Department' }, { name: 'designation', label: 'Designation' }, { name: 'dateOfJoining', label: 'Date of Joining' }, { name: 'dateOfRelieving', label: 'Date of Relieving' } ] },
  { id: 'facultyAchievements', title: '3. Faculty Achievements', fields: [ { name: 'facultyName', label: 'Faculty Name' }, { name: 'department', label: 'Department' }, { name: 'details', label: 'Details' }, { name: 'date', label: 'Date' } ] },
  { id: 'studentAchievements', title: '4. Student Achievements', fields: [ { name: 'studentName', label: 'Student Name' }, { name: 'rollNo', label: 'Roll No.' }, { name: 'department', label: 'Department' }, { name: 'details', label: 'Details' }, { name: 'date', label: 'Date' } ] },
  { id: 'departmentAchievements', title: '5. Department Achievements', fields: [ { name: 'details', label: 'Details' }, { name: 'date', label: 'Date' } ] },
  { id: 'facultyEventsConducted', title: '6. Faculty Events Conducted', fields: [ { name: 'eventName', label: 'Event Name' }, { name: 'department', label: 'Department' }, { name: 'resourcePerson', label: 'Resource Person' }, { name: 'coordinator', label: 'Coordinator' }, { name: 'noOfFaculty', label: 'No. Faculty' }, { name: 'fromDate', label: 'From Date' }, { name: 'toDate', label: 'To Date' } ] },
  { id: 'studentEventsConducted', title: '7. Student Events Conducted', fields: [ { name: 'eventName', label: 'Event Name' }, { name: 'department', label: 'Department' }, { name: 'resourcePerson', label: 'Resource Person' }, { name: 'coordinator', label: 'Coordinator' }, { name: 'noOfStudents', label: 'No. Students' }, { name: 'fromDate', label: 'From Date' }, { name: 'toDate', label: 'To Date' } ] },
  { id: 'nonTechnicalEventsConducted', title: '8. Non-Technical Events', fields: [ { name: 'eventName', label: 'Event Name' }, { name: 'department', label: 'Department' }, { name: 'resourcePerson', label: 'Resource Person' }, { name: 'coordinator', label: 'Coordinator' }, { name: 'noOfStudents', label: 'No. Students' }, { name: 'fromDate', label: 'From Date' }, { name: 'toDate', label: 'To Date' } ] },
  { id: 'industryCollegeVisits', title: '9. Industry/Colleges Visit', fields: [ { name: 'industryName', label: 'Industry & Location' }, { name: 'department', label: 'Department' }, { name: 'coordinator', label: 'Coordinator' }, { name: 'noOfStudents', label: 'No. Students' }, { name: 'fromDate', label: 'From Date' }, { name: 'toDate', label: 'To Date' } ] },
  { id: 'hackathonParticipation', title: '10. Hackathon Participation', fields: [ { name: 'eventName', label: 'Event Name' }, { name: 'organizer', label: 'Organizer' }, { name: 'mentor', label: 'Mentor' }, { name: 'noOfStudents', label: 'Student Count' } ] },
  { id: 'facultyFdpCertification', title: '11. Faculty FDP/Certification', fields: [ { name: 'facultyName', label: 'Faculty Name' }, { name: 'certificationName', label: 'Certification Name' }, { name: 'duration', label: 'Duration' } ] },
  { id: 'facultyVisits', title: '12. Faculty visits', fields: [ { name: 'facultyName', label: 'Faculty Name' }, { name: 'collegeIndustryVisited', label: 'College/Industry Visited' }, { name: 'date', label: 'Date' } ] },
  { id: 'patentsPublished', title: '13. Patents published', fields: [ { name: 'title', label: 'Title' }, { name: 'applicationNo', label: 'Application No' }, { name: 'publicationDate', label: 'Publication Date' } ] },
  { id: 'vedicPrograms', title: '14. VEDIC programs', fields: [ { name: 'programName', label: 'Program Name' }, { name: 'location', label: 'Location' }, { name: 'noOfParticipants', label: 'Participants' } ] },
  { id: 'placements', title: '15. Placements', fields: [ { name: 'companyName', label: 'Company Name' }, { name: 'department', label: 'Department' }, { name: 'noOfStudents', label: 'No. Students' }, { name: 'package', label: 'Package' } ] },
  { id: 'mousSigned', title: '16. MoUs signed', fields: [ { name: 'organizationName', label: 'Org Name' }, { name: 'signingDate', label: 'Signing Date' }, { name: 'validityPeriod', label: 'Validity' }, { name: 'purpose', label: 'Purpose' } ] },
  { id: 'skillDevelopmentPrograms', title: '17. Skill development', fields: [ { name: 'topic', label: 'Topic' }, { name: 'coordinator', label: 'Coordinator' }, { name: 'sessions', label: 'No. Sessions' }, { name: 'noOfStudents', label: 'No. Students' } ] }
];

export default function ReportPreview() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const printRef = useRef();

  useEffect(() => {
    const loadReport = async () => {
      try {
        const { data } = await api.get(`/reports/${id}`);
        setReport(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadReport();
  }, [id]);

  const handleExportPdf = async () => {
    const element = printRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Weekly_Report_${report.department}.pdf`);
  };

  const handleExportDocx = () => {
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' " +
      "xmlns:w='urn:schemas-microsoft-com:office:word' " +
      "xmlns='http://www.w3.org/TR/REC-html40'>" +
      "<head><meta charset='utf-8'><title>Weekly Report</title></head><body>";
    const footer = "</body></html>";
    const sourceHTML = header + printRef.current.innerHTML + footer;
    
    const blob = new Blob(['\ufeff', sourceHTML], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Weekly_Report_${report.department}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!report) return <div>Loading Preview...</div>;

  return (
    <div className="animate-fade-in" style={{ padding: '24px', background: 'white', color: 'black', borderRadius: '8px', minHeight: '100%' }}>
      <div style={{ marginBottom: '24px', display: 'flex', gap: '12px' }}>
        <button className="btn btn-primary" onClick={handleExportPdf}>Export as PDF</button>
        <button className="btn btn-secondary" onClick={handleExportDocx} style={{ border: '1px solid #10B981', color: '#10B981' }}>Export as Word Document</button>
      </div>

      <div ref={printRef} style={{ padding: '20mm', fontFamily: 'Times New Roman, serif', background: 'white' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '18px', margin: '4px 0' }}>BVRIT HYDERABAD College of Engineering for Women</h2>
          <p style={{ margin: '2px 0', fontSize: '14px' }}>(UGC Autonomous Institution | Approved by AICTE | Affiliated to JNTUH)</p>
          <p style={{ margin: '2px 0', fontSize: '14px' }}>Bachupally, Hyderabad - 500 090</p>
          <h3 style={{ marginTop: '15px' }}>Weekly Report</h3>
        </div>

        <p style={{ marginBottom: '8px' }}><strong>Week Duration:</strong> {new Date(report.weekStartDate).toLocaleDateString()} to {new Date(report.weekEndDate).toLocaleDateString()}</p>
        <p style={{ marginBottom: '24px' }}><strong>Name of the Department:</strong> {report.department}</p>

        {SECTIONS_CONFIG.map((sectionConfig, sectionIndex) => {
          const entries = report[sectionConfig.id] || [];

          return (
            <div key={sectionConfig.id} style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '10px' }}>{sectionConfig.title}</h4>
              
              {entries.length === 0 ? (
                <p style={{ fontStyle: 'italic', color: '#555', paddingLeft: '20px' }}>Nil.</p>
              ) : (
                sectionConfig.id === 'generalPoints' ? (
                  <ul style={{ paddingLeft: '40px' }}>
                    {entries.map((item, i) => <li key={i}>{item.description}</li>)}
                  </ul>
                ) : (
                  <table className="report-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
                    <thead>
                      <tr>
                        <th style={{ border: '1px solid black', padding: '6px' }}>S. No</th>
                        {sectionConfig.fields.map(f => (
                          <th key={f.name} style={{ border: '1px solid black', padding: '6px' }}>{f.label}</th>
                        ))}
                        <th style={{ border: '1px solid black', padding: '6px' }}>Proof Document</th>
                      </tr>
                    </thead>
                    <tbody>
                      {entries.map((item, i) => (
                        <tr key={i}>
                          <td style={{ border: '1px solid black', padding: '6px' }}>{i + 1}</td>
                          {sectionConfig.fields.map(f => (
                            <td key={f.name} style={{ border: '1px solid black', padding: '6px' }}>{item[f.name]}</td>
                          ))}
                          <td style={{ border: '1px solid black', padding: '6px' }}>
                            {item.proofFileUrl ? (
                              <a href={`http://localhost:5000${item.proofFileUrl}`} target="_blank" rel="noreferrer" style={{ color: '#0066cc', textDecoration: 'underline' }}>View</a>
                            ) : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
