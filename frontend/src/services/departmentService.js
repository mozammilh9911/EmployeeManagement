
import api from './api';

// Get all departments
export const getDepartments = async () => {
  const response = await api.get('/department');
  return response.data;
};

// Get a department by ID
export const getDepartmentById = async (id) => {
  const response = await api.get(`/department/${id}`);
  return response.data;
};

// Create a department
export const createDepartment = async (departmentData) => {
  const response = await api.post('/department', departmentData);
  return response.data;
};

// Update a department
export const updateDepartment = async (id, departmentData) => {
  const response = await api.put(`/department/${id}`, departmentData);
  return response.data;
};

// Delete a department
export const deleteDepartment = async (id) => {
  const response = await api.delete(`/department/${id}`);
  return response.data;
};
