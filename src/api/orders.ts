import axios from 'axios';
import type { Order, OrderDetail, OrderInput, OrderUpdate, OrderListResponse } from '../types/order';

const API_URL = 'https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1';

export const fetchOrders = async (filters: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  payment_status?: string;
}) => {
  const response = await axios.get<OrderListResponse>(`${API_URL}/orders-api`, {
    params: {
      page: filters.page || 1,
      limit: filters.limit || 10,
      search: filters.search,
      status: filters.status,
      payment_status: filters.payment_status,
    },
  });

  const data = response.data;
  if (data.pagination.page === 0 || data.pagination.limit === 0) {
    data.pagination.page = 1;
    data.pagination.limit = 10;
    data.pagination.hasNext = data.orders.length > 0 && data.pagination.total > data.orders.length;
    data.pagination.hasPrev = data.pagination.page > 1;
  }
  return data;
};

export const createOrder = async (order: OrderInput) => {
  const response = await axios.post<Order>(`${API_URL}/orders-api`, order);
  return response.data;
};

export const fetchOrderById = async (id: string) => {
  const response = await axios.get<OrderDetail>(`${API_URL}/orders-api/${id}`);
  return response.data;
};

export const updateOrder = async (id: string, order: OrderUpdate) => {
  const response = await axios.put<Order>(`${API_URL}/orders-api/${id}`, order);
  return response.data;
};

export const deleteOrder = async (id: string) => {
  const response = await axios.delete(`${API_URL}/orders-api/${id}`);
  return response.data;
};