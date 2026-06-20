import axios from 'axios';
import { Role } from './shared';

const API_URL = 'http://localhost:4000/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically inject JWT bearer token from localStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('tguard_access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication endpoints
export const authApi = {
  login: async (dto: any) => {
    const res = await apiClient.post('/auth/login', dto);
    return res.data;
  },
  register: async (dto: any) => {
    const res = await apiClient.post('/auth/register', dto);
    return res.data;
  },
};

// Profiles / Users endpoints
export const userApi = {
  getProfile: async () => {
    const res = await apiClient.get('/users/profile');
    return res.data;
  },
  updateProfile: async (dto: any) => {
    const res = await apiClient.put('/users/profile', dto);
    return res.data;
  },
  createLink: async (dto: any) => {
    const res = await apiClient.post('/users/links', dto);
    return res.data;
  },
  getLinks: async () => {
    const res = await apiClient.get('/users/links');
    return res.data;
  },
};

// Notifications endpoints
export const notificationApi = {
  getNotifications: async () => {
    const res = await apiClient.get('/notifications');
    return res.data;
  },
  createNotification: async (dto: any) => {
    const res = await apiClient.post('/notifications', dto);
    return res.data;
  },
  markRead: async (id: string) => {
    const res = await apiClient.put(`/notifications/${id}/read`);
    return res.data;
  },
  markAllRead: async () => {
    const res = await apiClient.put('/notifications/read-all');
    return res.data;
  },
};

// Chats endpoints
// We represent simple endpoints to fetch messages by threadId
export const chatApi = {
  getMessages: async (threadId: string) => {
    const res = await apiClient.get(`/chat/threads/${threadId}/messages`);
    return res.data;
  },
  getAllMessages: async () => {
    const res = await apiClient.get('/chat/messages');
    return res.data;
  },
  sendMessage: async (threadId: string, text: string, senderRole: Role, senderName: string) => {
    const res = await apiClient.post(`/chat/threads/${threadId}/messages`, {
      text,
      senderRole,
      senderName,
    });
    return res.data;
  },
};

// Parent controls endpoints
export const parentApi = {
  lockChildDevice: async (deviceId: string, isLocked: boolean) => {
    const res = await apiClient.post(`/parent/devices/${deviceId}/lock`, { isLocked });
    return res.data;
  },
};
