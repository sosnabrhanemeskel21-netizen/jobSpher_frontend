import React, { useState, useEffect } from 'react';
import { companyService } from '../services/companyService';
import { paymentService } from '../services/paymentService';
import { jobService } from '../services/jobService';
import Navbar from '../components/Navbar';
import './EmployerDashboard.css';

const EmployerDashboard = () => {
  const [company, setCompany] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    industry: '',
    website: '',
    address: '',
    phoneNumber: '',
  });
  const [paymentFile, setPaymentFile] = useState(null);
  const [referenceNumber, setReferenceNumber] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [companyData, paymentData, jobsData] = await Promise.all([
        companyService.getMyCompany().catch(() => null),
        paymentService.getPaymentStatus().catch(() => null),
        jobService.getMyJobs().catch(() => []),
      ]);
      setCompany(companyData);
      setPaymentStatus(paymentData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompanySubmit = async (e) => {
    e.preventDefault();
    try {
      const data = company
        ? await companyService.updateCompany(formData)
        : await companyService.createCompany(formData);
      setCompany(data);
      setShowCompanyForm(false);
      alert('Company information saved successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to save company information');
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!paymentFile) {
      alert('Please select a file');
      return;
    }
    try {
      await paymentService.uploadPayment(paymentFile, referenceNumber);
      alert('Payment proof uploaded successfully! Admin will verify within 24-48 hours.');
      setShowPaymentForm(false);
      loadData();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to upload payment proof');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="employer-dashboard">
        <h1>Employer Dashboard</h1>

        {!company ? (
          <div className="card">
            <h2>Create Your Company Profile</h2>
            <form onSubmit={handleCompanySubmit}>
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Industry</label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary">Save Company</button>
            </form>
          </div>
        ) : (
          <>
            <div className="card">
              <h2>Company Information</h2>
              <p><strong>Name:</strong> {company.name}</p>
              <p><strong>Payment Verified:</strong> {company.paymentVerified ? 'Yes' : 'No'}</p>
              <button onClick={() => setShowCompanyForm(true)}>Edit Company</button>
            </div>

            {!company.paymentVerified && (
              <div className="card">
                <h2>Upload Payment Proof</h2>
                {paymentStatus && (
                  <p>Status: {paymentStatus.status}</p>
                )}
                {showPaymentForm ? (
                  <form onSubmit={handlePaymentSubmit}>
                    <div className="form-group">
                      <label>Payment Proof (Image or PDF)</label>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => setPaymentFile(e.target.files[0])}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Reference Number</label>
                      <input
                        type="text"
                        value={referenceNumber}
                        onChange={(e) => setReferenceNumber(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn-primary">Upload</button>
                    <button type="button" onClick={() => setShowPaymentForm(false)}>Cancel</button>
                  </form>
                ) : (
                  <button onClick={() => setShowPaymentForm(true)} className="btn-primary">
                    Upload Payment Proof
                  </button>
                )}
              </div>
            )}

            {company.paymentVerified && (
              <div className="card">
                <h2>My Jobs</h2>
                {jobs.length === 0 ? (
                  <p>No jobs posted yet</p>
                ) : (
                  <ul>
                    {jobs.map((job) => (
                      <li key={job.id}>
                        <strong>{job.title}</strong> - {job.status}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EmployerDashboard;

