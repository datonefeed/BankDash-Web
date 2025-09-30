import axios from 'axios';
import type { Category, CategoryInput } from '../types/category';

const API_URL = 'https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1';

export const fetchCategories = async (params: { include_count?: boolean } = {}) => {
  const response = await axios.get<Category[]>(`${API_URL}/categories-api`, {
    params: {
      include_count: params.include_count || false,
    },
  });
  return response.data;
};

export const createCategory = async (category: CategoryInput) => {
  const response = await axios.post<Category>(`${API_URL}/categories-api`, category);
  return response.data;
};

export const updateCategory = async (id: string, category: CategoryInput) => {
  const response = await axios.put<Category>(`${API_URL}/categories-api/${id}`, category);
  return response.data;
};

export const deleteCategory = async (id: string) => {
  const response = await axios.delete(`${API_URL}/categories-api/${id}`);
  return response.data;
};

export const fetchCategoryById = async (id: string) => {
  const response = await axios.get<Category>(`${API_URL}/categories-api/${id}`);
  return response.data;
};