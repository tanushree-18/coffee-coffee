import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { EmployerRegister } from './pages/EmployerRegister';
import { EmployeeRegister } from './pages/EmployeeRegister';
import { EmployerJobs } from './pages/EmployerJobs';
import { EmployeeJobs } from './pages/EmployeeJobs';
import { EmployerDashboard } from './pages/EmployerDashboard';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { EmployerProfile } from './pages/EmployerProfile';
import { EmployeeProfile } from './pages/EmployeeProfile';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/employer/register" element={<EmployerRegister />} />
            <Route path="/employee/register" element={<EmployeeRegister />} />
            <Route path="/employer/jobs" element={<EmployerJobs />} />
            <Route path="/employee/jobs" element={<EmployeeJobs />} />
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
            <Route path="/employer/profile" element={<EmployerProfile />} />
            <Route path="/employee/profile" element={<EmployeeProfile />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;