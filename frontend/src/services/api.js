import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Client APIs
export const createClient = (clientData) => api.post('/clients', clientData);
export const listClients = () => api.get('/clients');

// Case APIs
export const createCase = (caseData) => api.post('/cases', caseData);
export const listCases = (params = {}) => api.get('/cases', { params });
export const getCase = (caseId) => api.get(`/cases/${caseId}`);
export const updateCase = (caseId, caseData) => api.patch(`/cases/${caseId}`, caseData);

export default api;
