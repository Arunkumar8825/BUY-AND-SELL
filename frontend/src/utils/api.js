// src/utils/api.js
const API_BASE_URL = 'http://localhost:5000/api'; // Adjust to your backend URL

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

export const authAPI = {
  login: (credentials) => 
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }).then(res => res.json()),
  
  register: (userData) =>
    fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    }).then(res => res.json()),

  getProfile: () =>
    fetch(`${API_BASE_URL}/auth/profile`, {
      headers: getAuthHeaders(),
    }).then(res => res.json()),
};

export const productsAPI = {
  getProducts: () => 
    fetch(`${API_BASE_URL}/products`).then(res => res.json()),
  
  getProduct: (id) => 
    fetch(`${API_BASE_URL}/products/${id}`).then(res => res.json()),
  
  createProduct: (productData) =>
    fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    }).then(res => res.json()),

  getUserProducts: () =>
    fetch(`${API_BASE_URL}/products/my-products`, {
      headers: getAuthHeaders(),
    }).then(res => res.json()),

  updateProduct: (id, productData) =>
    fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    }).then(res => res.json()),

  deleteProduct: (id) =>
    fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then(res => res.json()),
};

export default { authAPI, productsAPI };