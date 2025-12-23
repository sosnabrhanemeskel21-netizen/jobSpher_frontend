import api from './api';

export const adminService = {
  getPendingPayments: async () => {
    const response = await api.get('/admin/payments');
    return response.data;
  },

  verifyPayment: async (paymentId, status, adminNotes) => {
    const response = await api.put(`/admin/payments/${paymentId}/verify`, {
      status,
      adminNotes,
    });
    return response.data;
  },

  getPendingJobs: async () => {
    const response = await api.get('/admin/jobs/pending');
    return response.data;
  },

  approveJob: async (jobId) => {
    const response = await api.put(`/admin/jobs/${jobId}/approve`);
    return response.data;
  },

  rejectJob: async (jobId, reason) => {
    const response = await api.put(`/admin/jobs/${jobId}/reject`, null, {
      params: { reason },
    });
    return response.data;
  },
};

