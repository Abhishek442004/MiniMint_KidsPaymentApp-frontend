// API utility functions for backend communication
// In production, replace BASE_URL with your actual backend URL

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Generic request handler
const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth APIs
export const authAPI = {
  login: (credentials) => 
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  
  signup: (userData) => 
    request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  
  logout: () => 
    request('/auth/logout', { method: 'POST' }),
};

// Transaction APIs
export const transactionAPI = {
  getAll: (userId) => 
    request(`/transactions/${userId}`),
  
  create: (transactionData) => 
    request('/transactions', {
      method: 'POST',
      body: JSON.stringify(transactionData),
    }),
  
  approve: (transactionId) => 
    request(`/transactions/${transactionId}/approve`, {
      method: 'PUT',
    }),
  
  decline: (transactionId) => 
    request(`/transactions/${transactionId}/decline`, {
      method: 'PUT',
    }),
};

// Chore APIs
export const choreAPI = {
  getAll: (userId) => 
    request(`/chores/${userId}`),
  
  create: (choreData) => 
    request('/chores', {
      method: 'POST',
      body: JSON.stringify(choreData),
    }),
  
  complete: (choreId) => 
    request(`/chores/${choreId}/complete`, {
      method: 'PUT',
    }),
  
  approve: (choreId) => 
    request(`/chores/${choreId}/approve`, {
      method: 'PUT',
    }),
  
  delete: (choreId) => 
    request(`/chores/${choreId}`, {
      method: 'DELETE',
    }),
};

// User APIs
export const userAPI = {
  getProfile: (userId) => 
    request(`/users/${userId}`),
  
  updateProfile: (userId, userData) => 
    request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),
  
  getChildren: (parentId) => 
    request(`/users/${parentId}/children`),
  
  addChild: (parentId, childData) => 
    request(`/users/${parentId}/children`, {
      method: 'POST',
      body: JSON.stringify(childData),
    }),
};

// Wallet APIs
export const walletAPI = {
  getBalance: (userId) => 
    request(`/wallet/${userId}/balance`),
  
  addFunds: (userId, amount) => 
    request(`/wallet/${userId}/add`, {
      method: 'POST',
      body: JSON.stringify({ amount }),
    }),
  
  freezeCard: (userId) => 
    request(`/wallet/${userId}/freeze`, {
      method: 'PUT',
    }),
  
  unfreezeCard: (userId) => 
    request(`/wallet/${userId}/unfreeze`, {
      method: 'PUT',
    }),
};

export default {
  auth: authAPI,
  transactions: transactionAPI,
  chores: choreAPI,
  users: userAPI,
  wallet: walletAPI,
};