import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AssessmentPage from './pages/AssessmentPage';
import './styles/index.css';

function App() {
  const [user] = React.useState({
    name: 'Dr. Sarah',
    role: 'Medical Professional',
  });

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Header user={user} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
