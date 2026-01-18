import apiClient from './apiClient';

// Auth API calls
export const authAPI = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
    department?: string;
  }) => apiClient.post('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    apiClient.post('/auth/login', data),

  getMe: () => apiClient.get('/auth/me'),

  getAllUsers: () => apiClient.get('/auth/users'),

  getUserById: (id: string) => apiClient.get(`/auth/users/${id}`),

  updateProfile: (data: { name?: string; department?: string; avatar?: string }) =>
    apiClient.put('/auth/profile', data),
};

// Tickets API calls
export const ticketsAPI = {
  createTicket: (data: {
    title: string;
    description: string;
    priority?: string;
    category?: string;
    tags?: string[];
  }) => apiClient.post('/tickets', data),

  getAllTickets: (params?: {
    status?: string;
    priority?: string;
    assignee?: string;
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
  }) => apiClient.get('/tickets', { params }),

  getTicketById: (id: string) => apiClient.get(`/tickets/${id}`),

  updateTicket: (
    id: string,
    data: {
      title?: string;
      description?: string;
      status?: string;
      priority?: string;
      assignee?: string;
      category?: string;
      tags?: string[];
      resolution?: string;
    }
  ) => apiClient.put(`/tickets/${id}`, data),

  deleteTicket: (id: string) => apiClient.delete(`/tickets/${id}`),

  getTicketStats: () => apiClient.get('/tickets/stats/overview'),
};

// Comments API calls
export const commentsAPI = {
  createComment: (data: {
    text: string;
    ticketId: string;
    isInternal?: boolean;
  }) => apiClient.post('/comments', data),

  getCommentsByTicket: (ticketId: string) =>
    apiClient.get(`/comments/${ticketId}`),

  updateComment: (id: string, data: { text: string }) =>
    apiClient.put(`/comments/${id}`, data),

  deleteComment: (id: string) => apiClient.delete(`/comments/${id}`),
};
