import apiClient from './apiClient';

export const authService = {
  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getProfile: async () => {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },
};

export const doctorService = {
  getAllDoctors: async () => {
    const response = await apiClient.get('/doctors');
    return response.data;
  },

  getDoctorById: async (id) => {
    const response = await apiClient.get(`/doctors/${id}`);
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await apiClient.put('/doctors/profile', profileData);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get('/doctors/stats');
    return response.data;
  },
};

export const patientService = {
  getAllPatients: async () => {
    const response = await apiClient.get('/patients');
    return response.data;
  },

  getPatientById: async (id) => {
    const response = await apiClient.get(`/patients/${id}`);
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await apiClient.put('/patients/profile', profileData);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get('/patients/stats');
    return response.data;
  },
};

export const appointmentService = {
  bookAppointment: async (appointmentData) => {
    const response = await apiClient.post('/appointments', appointmentData);
    return response.data;
  },

  getAllAppointments: async () => {
    const response = await apiClient.get('/appointments');
    return response.data;
  },

  getAppointmentById: async (id) => {
    const response = await apiClient.get(`/appointments/${id}`);
    return response.data;
  },

  getMyAppointments: async (patientId) => {
    const response = await apiClient.get(`/appointments/user/${patientId}`);
    return response.data;
  },

  updateAppointment: async (id, updateData) => {
    const response = await apiClient.put(`/appointments/${id}`, updateData);
    return response.data;
  },

  cancelAppointment: async (id) => {
    const response = await apiClient.put(`/appointments/${id}/cancel`);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get('/appointments/stats');
    return response.data;
  },
};
