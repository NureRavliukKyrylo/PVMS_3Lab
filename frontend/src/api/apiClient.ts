import axios from 'axios';

// initializing default client for all Axios requests

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
