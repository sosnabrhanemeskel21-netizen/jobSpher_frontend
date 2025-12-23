import React, { useState, useEffect } from 'react';
import { applicationService } from '../services/applicationService';
import Navbar from '../components/Navbar';
import './JobSeekerApplications.css';

const JobSeekerApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const data = await applicationService.getMyApplications();
      setApplications(data);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'HIRED':
        return '#28a745';
      case 'SHORTLISTED':
      case 'INTERVIEW':
        return '#007bff';
      case 'REJECTED':
        return '#dc3545';
      default:
        return '#666';
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="applications-container">
        <h1>My Applications</h1>
        {applications.length === 0 ? (
          <p>You haven't applied to any jobs yet.</p>
        ) : (
          <div className="applications-list">
            {applications.map((app) => (
              <div key={app.id} className="application-card">
                <h3>{app.job?.title}</h3>
                <p className="company-name">{app.job?.company?.name}</p>
                <p className="applied-date">
                  Applied: {new Date(app.appliedAt).toLocaleDateString()}
                </p>
                <p
                  className="status"
                  style={{ color: getStatusColor(app.status) }}
                >
                  Status: {app.status}
                </p>
                {app.employerNotes && (
                  <p className="notes">{app.employerNotes}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobSeekerApplications;

