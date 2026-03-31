const mongoose = require('mongoose');

const entryBase = {
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  proofFileUrl: { type: String },
};

const reportSchema = new mongoose.Schema({
  weekStartDate: { type: Date, required: true },
  weekEndDate: { type: Date, required: true },
  department: { type: String, required: true },
  status: { type: String, enum: ['Draft', 'Pending Validation', 'Approved'], default: 'Draft' },
  
  generalPoints: [{ ...entryBase, description: String }],
  facultyJoinedRelieved: [{ ...entryBase, facultyName: String, department: String, designation: String, dateOfJoining: String, dateOfRelieving: String }],
  facultyAchievements: [{ ...entryBase, facultyName: String, department: String, details: String, date: String }],
  studentAchievements: [{ ...entryBase, studentName: String, rollNo: String, department: String, details: String, date: String }],
  departmentAchievements: [{ ...entryBase, details: String, date: String }],
  facultyEventsConducted: [{ ...entryBase, eventName: String, department: String, resourcePerson: String, coordinator: String, noOfFaculty: String, fromDate: String, toDate: String }],
  studentEventsConducted: [{ ...entryBase, eventName: String, department: String, resourcePerson: String, coordinator: String, noOfStudents: String, fromDate: String, toDate: String }],
  nonTechnicalEventsConducted: [{ ...entryBase, eventName: String, department: String, resourcePerson: String, coordinator: String, noOfStudents: String, fromDate: String, toDate: String }],
  industryCollegeVisits: [{ ...entryBase, industryName: String, location: String, coordinator: String, noOfStudents: String, fromDate: String, toDate: String }],
  hackathonParticipation: [{ ...entryBase, eventName: String, organizer: String, mentor: String, noOfStudents: String }],
  facultyFdpCertification: [{ ...entryBase, facultyName: String, certificationName: String, duration: String }],
  facultyVisits: [{ ...entryBase, facultyName: String, collegeIndustryVisited: String, date: String }],
  patentsPublished: [{ ...entryBase, title: String, applicationNo: String, publicationDate: String }],
  vedicPrograms: [{ ...entryBase, programName: String, location: String, noOfParticipants: String }],
  placements: [{ ...entryBase, companyName: String, department: String, noOfStudents: String, package: String }],
  mousSigned: [{ ...entryBase, organizationName: String, signingDate: String, validityPeriod: String, purpose: String }],
  skillDevelopmentPrograms: [{ ...entryBase, topic: String, coordinator: String, sessions: String, noOfStudents: String }],

}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
