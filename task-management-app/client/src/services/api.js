import axios from 'axios';
import io from 'socket.io-client';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let socket = null;

export const connectSocket = (userId) => {
  if (!socket) {
    socket = io('http://localhost:5000');
    socket.emit('join-user', userId);
  }
  return socket;
};

export const getSocket = () => socket;

// Auth APIs
export const register = (username, email, password) =>
  api.post('/auth/register', { username, email, password });

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

// Task APIs
export const getTasks = () => api.get('/tasks');

export const createTask = (taskData) => api.post('/tasks', taskData);

export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const toggleTaskStatus = (id) => api.patch(`/tasks/${id}/toggle`);
