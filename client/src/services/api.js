// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Token management
const getToken = () => localStorage.getItem('token');
const setToken = (token) => localStorage.setItem('token', token);
const removeToken = () => localStorage.removeItem('token');

// Base fetch wrapper with auth
const apiFetch = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    console.error('API Error Response:', data);
    // Handle validation errors - show specific field errors
    let errorMessage = data.message || 'API request failed';
    if (data.errors && Array.isArray(data.errors)) {
      errorMessage = data.errors.map(e => e.msg || e.message).join(', ');
    }
    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

// ==================== Auth API ====================
export const authAPI = {
  login: async (credentials) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  register: async (userData) => {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  logout: () => {
    removeToken();
  },

  getCurrentUser: async () => {
    return apiFetch('/auth/me');
  },

  updateProfile: async (profileData) => {
    return apiFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  changePassword: async (passwordData) => {
    const data = await apiFetch('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  forgotPassword: async (email) => {
    return apiFetch('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  resetPassword: async (token, password) => {
    return apiFetch('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    });
  },

  isAuthenticated: () => {
    return !!getToken();
  },
};

// ==================== Student API ====================
export const studentAPI = {
  getLeaveRequests: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/student/leave-requests${query ? `?${query}` : ''}`);
  },

  getLeaveRequest: async (id) => {
    return apiFetch(`/student/leave-requests/${id}`);
  },

  createLeaveRequest: async (requestData) => {
    return apiFetch('/student/leave-requests', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  },

  getTestSession: async (requestId) => {
    return apiFetch(`/student/tests/${requestId}`);
  },

  startTest: async (sessionId) => {
    return apiFetch(`/student/tests/${sessionId}/start`, {
      method: 'POST',
    });
  },

  submitTest: async (submitData) => {
    return apiFetch('/student/tests/submit', {
      method: 'POST',
      body: JSON.stringify(submitData),
    });
  },

  getDashboard: async () => {
    return apiFetch('/student/dashboard');
  },
};

// ==================== Admin API ====================
export const adminAPI = {
  getLeaveRequests: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/admin/leave-requests${query ? `?${query}` : ''}`);
  },

  getLeaveRequest: async (id) => {
    return apiFetch(`/admin/leave-requests/${id}`);
  },

  updateLeaveStatus: async (id, statusData) => {
    return apiFetch(`/admin/leave-requests/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify(statusData),
    });
  },

  getDashboard: async () => {
    return apiFetch('/admin/dashboard');
  },

  getStudents: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/admin/students${query ? `?${query}` : ''}`);
  },

  updateStudentStatus: async (id, isActive) => {
    return apiFetch(`/admin/students/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ isActive }),
    });
  },

  getAnalytics: async () => {
    return apiFetch('/admin/analytics');
  },
};

// ==================== Questions API ====================
export const questionsAPI = {
  // MCQ
  getMCQQuestions: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/questions/mcq${query ? `?${query}` : ''}`);
  },

  getMCQQuestion: async (id) => {
    return apiFetch(`/questions/mcq/${id}`);
  },

  createMCQQuestion: async (questionData) => {
    return apiFetch('/questions/mcq', {
      method: 'POST',
      body: JSON.stringify(questionData),
    });
  },

  updateMCQQuestion: async (id, questionData) => {
    return apiFetch(`/questions/mcq/${id}`, {
      method: 'PUT',
      body: JSON.stringify(questionData),
    });
  },

  deleteMCQQuestion: async (id) => {
    return apiFetch(`/questions/mcq/${id}`, {
      method: 'DELETE',
    });
  },

  // Coding
  getCodingQuestions: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/questions/coding${query ? `?${query}` : ''}`);
  },

  getCodingQuestion: async (id) => {
    return apiFetch(`/questions/coding/${id}`);
  },

  createCodingQuestion: async (questionData) => {
    return apiFetch('/questions/coding', {
      method: 'POST',
      body: JSON.stringify(questionData),
    });
  },

  updateCodingQuestion: async (id, questionData) => {
    return apiFetch(`/questions/coding/${id}`, {
      method: 'PUT',
      body: JSON.stringify(questionData),
    });
  },

  deleteCodingQuestion: async (id) => {
    return apiFetch(`/questions/coding/${id}`, {
      method: 'DELETE',
    });
  },

  getStats: async () => {
    return apiFetch('/questions/stats');
  },
};

// ==================== Notifications API ====================
export const notificationsAPI = {
  getNotifications: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/notifications${query ? `?${query}` : ''}`);
  },

  getUnreadCount: async () => {
    return apiFetch('/notifications/unread-count');
  },

  markAsRead: async (id) => {
    return apiFetch(`/notifications/${id}/read`, {
      method: 'PUT',
    });
  },

  markAllAsRead: async () => {
    return apiFetch('/notifications/read-all', {
      method: 'PUT',
    });
  },

  deleteNotification: async (id) => {
    return apiFetch(`/notifications/${id}`, {
      method: 'DELETE',
    });
  },

  deleteAllRead: async () => {
    return apiFetch('/notifications', {
      method: 'DELETE',
    });
  },
};

// Export all APIs
export default {
  auth: authAPI,
  student: studentAPI,
  admin: adminAPI,
  questions: questionsAPI,
  notifications: notificationsAPI,
};
