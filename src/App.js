import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import JobList from './pages/JobList';
import JobDetails from './pages/JobDetails';
import EmployerDashboard from './pages/EmployerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import JobSeekerApplications from './pages/JobSeekerApplications';
import './App.css';
import Navbar from './components/Navbar';

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
      <Route path="/jobs" element={<><Navbar /><JobList /></>} />
      <Route path="/jobs/:id" element={<><Navbar /><JobDetails /></>} />
      <Route
        path="/employer"
        element={
          <PrivateRoute allowedRoles={['EMPLOYER']}>
            <EmployerDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-applications"
        element={
          <PrivateRoute allowedRoles={['JOB_SEEKER']}>
            <JobSeekerApplications />
          </PrivateRoute>
        }
      />
      <Route path="/" element={<Navigate to="/jobs" />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
