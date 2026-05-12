import axios from 'axios';

const API_URL = 'http://localhost:8080/api/products';

export const getProducts = async (page = 0, size = 10, name = '') => {
  const response = await axios.get(API_URL, {
    params: { page, size, name }
  });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createProduct = async (product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
};

export const updateProduct = async (id, product) => {
  const response = await axios.put(`${API_URL}/${id}`, product);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
