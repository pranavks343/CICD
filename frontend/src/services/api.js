const API_BASE_URL = 'http://localhost:8080/api';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error(`API request failed: ${endpoint}`, error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  logout: async () => {
    return apiRequest('/auth/logout', {
      method: 'POST',
    });
  },
};

// Users API
export const usersAPI = {
  getAllUsers: async () => {
    return apiRequest('/users');
  },

  getUsersByRole: async (role) => {
    return apiRequest(`/users/role/${role}`);
  },

  getUserById: async (id) => {
    return apiRequest(`/users/${id}`);
  },

  getUserByEmail: async (email) => {
    return apiRequest(`/users/email/${email}`);
  },

  updateUser: async (id, userData) => {
    return apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  deleteUser: async (id) => {
    return apiRequest(`/users/${id}`, {
      method: 'DELETE',
    });
  },

  activateUser: async (id) => {
    return apiRequest(`/users/${id}/activate`, {
      method: 'PUT',
    });
  },

  getUserCount: async () => {
    return apiRequest('/users/count');
  },

  getUserCountByRole: async (role) => {
    return apiRequest(`/users/count/role/${role}`);
  },
};

// Helper function to check if backend is available
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/count`);
    return response.ok;
  } catch (error) {
    return false;
  }
};

export default {
  authAPI,
  usersAPI,
  checkBackendHealth,
};
