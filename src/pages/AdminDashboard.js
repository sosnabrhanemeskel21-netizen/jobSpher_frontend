import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import Navbar from '../components/Navbar';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [pendingPayments, setPendingPayments] = useState([]);
  const [pendingJobs, setPendingJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [payments, jobs] = await Promise.all([
        adminService.getPendingPayments(),
        adminService.getPendingJobs(),
      ]);
      setPendingPayments(payments);
      setPendingJobs(jobs);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = async (paymentId, status) => {
    try {
      await adminService.verifyPayment(paymentId, status, '');
      alert(`Payment ${status.toLowerCase()} successfully`);
      loadData();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to verify payment');
    }
  };

  const handleApproveJob = async (jobId) => {
    try {
      await adminService.approveJob(jobId);
      alert('Job approved successfully');
      loadData();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to approve job');
    }
  };

  const handleRejectJob = async (jobId) => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      try {
        await adminService.rejectJob(jobId, reason);
        alert('Job rejected');
        loadData();
      } catch (error) {
        alert(error.response?.data?.error || 'Failed to reject job');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>

        <div className="card">
          <h2>Pending Payments ({pendingPayments.length})</h2>
          {pendingPayments.length === 0 ? (
            <p>No pending payments</p>
          ) : (
            <div className="list">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="item">
                  <p><strong>Employer:</strong> {payment.employer?.email}</p>
                  <p><strong>Reference:</strong> {payment.referenceNumber}</p>
                  <p><strong>Uploaded:</strong> {new Date(payment.uploadDate).toLocaleDateString()}</p>
                  <div className="actions">
                    <button
                      onClick={() => handleVerifyPayment(payment.id, 'VERIFIED')}
                      className="btn-success"
                    >
                      Verify
                    </button>
                    <button
                      onClick={() => handleVerifyPayment(payment.id, 'REJECTED')}
                      className="btn-danger"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2>Pending Jobs ({pendingJobs.length})</h2>
          {pendingJobs.length === 0 ? (
            <p>No pending jobs</p>
          ) : (
            <div className="list">
              {pendingJobs.map((job) => (
                <div key={job.id} className="item">
                  <p><strong>{job.title}</strong></p>
                  <p>{job.company?.name} - {job.location}</p>
                  <div className="actions">
                    <button
                      onClick={() => handleApproveJob(job.id)}
                      className="btn-success"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleRejectJob(job.id)}
                      className="btn-danger"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

