import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ReportEditor from './pages/ReportEditor';
import ReportPreview from './pages/ReportPreview';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  }

  return (
    <Router>
      <div className="app-container">
        {user && (
          <aside style={{ width: '250px', background: 'rgba(0,0,0,0.3)', borderRight: '1px solid var(--border)', padding: '24px' }}>
            <h2 className="text-gradient">BVRIT Weekly</h2>
            <div style={{ marginTop: '2rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Welcome, {user.name}</p>
              <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '2rem' }}>{user.role} - {user.department}</p>
              
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '16px' }}><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</a></li>
                <li style={{ marginBottom: '16px' }}>
                  <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} className="btn btn-secondary" style={{ width: '100%' }}>Logout</button>
                </li>
              </ul>
            </div>
          </aside>
        )}
        <main className="main-content">
          <Routes>
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
            <Route path="/" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
            <Route path="/report/:id" element={user ? <ReportEditor user={user} /> : <Navigate to="/login" />} />
            <Route path="/preview/:id" element={user ? <ReportPreview user={user} /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
