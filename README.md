# Collaborative Weekly Report Management System

A robust, MERN-stack web application designed for academic institutions to effortlessly manage, compile, and export departmental weekly reports. Featuring a premium, glassmorphism-inspired UI and comprehensive Role-Based Access Control (RBAC).

## 🚀 Features

- **Role-Based Access Control (RBAC)**: Secure routing and data boundaries for different user types:
  - **Admin**: Read-only institution-wide access. Can view and export any departmental report.
  - **Coordinator / Faculty**: Can create new weekly reports, add/edit/delete row entries, and finalize submissions.
- **Dynamic 17-Section Reporting**: Pre-configured dynamic forms supporting 17 unique academic sections (Achievements, Events, Patents, Placements, etc.).
- **Live In-Line Editing**: Add, delete, or perfectly recall and update existing table rows without losing attached file configurations.
- **File Upload Integration**: Users can easily attach proof documents to individual entries, securely stored on the server using `multer`.
- **Live Metrics Dashboard**: Visual dashboards tracking completion rates, total entries, and individualized contribution statistics.
- **PDF & MS Word Export**: One-click generation of beautifully formatted PDF snapshots (via `html2canvas` & `jspdf`) and editable MS Word (`.doc`) files.
- **Premium Light Mode UI**: A stunning frosted-glass UI built with Vanilla CSS for maximum performance, responsiveness, and aesthetic appeal.

## 🛠️ Technology Stack

- **Frontend**: React (Vite), React Router DOM, Axios, Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **File Management**: Multer
- **Export Tools**: jsPDF, html2canvas

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or via MongoDB Atlas)

### 1. Repository Setup
Clone the project repository to your local environment.

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/weekly_report_db
JWT_SECRET=your_super_secret_key_here
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

## 👩‍💻 Usage Workflow

1. **Register**: Create an account as an Admin, Coordinator, or Faculty member. (Note: Only Coordinators and Faculty can manipulate data).
2. **Dashboard**: Navigate your assigned departmental reports. Admins can view all reports institution-wide.
3. **Edit Data**: Coordinators/Faculty can click "Edit Data" on active reports to populate the 17 distinct sections. Add row entries, upload proof files, and click "+ Save Input to Table" to commit them to the live table.
4. **Final Submission**: Once all 17 sections are finalized, click the "Final Submission" button to patch the global report status to "Approved".
5. **Preview & Export**: Admins and authorized roles can click "View" to preview the entire compiled report at a glance. Access underlying file proofs directly, or export the entire document as a strictly formatted PDF or Word Document.

## 📝 License

This project is licensed under the MIT License.
