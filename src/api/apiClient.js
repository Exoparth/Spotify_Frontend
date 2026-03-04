import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
};

// Music APIs
export const musicAPI = {
  getAllMusics: () => apiClient.get('/music/'),

  uploadMusic: (formData) =>
    apiClient.post('/music/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),

  getAllAlbums: () => apiClient.get('/music/albums'),

  getAlbumById: (albumId) => apiClient.get(`/music/album/${albumId}`),

  getMyMusics: () => apiClient.get('/music/my-musics'),

getMyAlbums: () => apiClient.get('/music/my-albums'),


  createAlbum: (formData) =>
    apiClient.post('/music/album', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};

export default apiClient;