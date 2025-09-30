import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { message } from 'antd';
import type { Order } from '../types/order';

const API_URL = 'https://lzmqrlddtkpzhnlgjlwq.supabase.co/functions/v1';

export interface DashboardOverview {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  pendingOrders: number;
  totalRevenue: number;
  recentOrders: Order[];
}

export interface SalesChart {
  date: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
    id: string;
  name: string;
  price: number;
  image_url: string;
  totalSold: number;
}

export interface OrderStatus {
  status: string;
  count: number;
}

export interface LowStock {
  id: string;
  name: string;
  sku: string;
  stock_quantity: number;
  price: number;
}

export const useDashboardOverviewQuery = () => {
  return useQuery<DashboardOverview>({
    queryKey: ['dashboard', 'overview'],
    queryFn: async () => {
      try {
        const response = await axios.get<DashboardOverview>(`${API_URL}/dashboard-api`, {
          params: { type: 'overview' },
        });
        return response.data;
      } catch (error) {
        message.error('Không thể tải dữ liệu tổng quan: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useSalesChartQuery = () => {
  return useQuery<SalesChart[]>({
    queryKey: ['dashboard', 'sales-chart'],
    queryFn: async () => {
      try {
        const response = await axios.get<SalesChart[]>(`${API_URL}/dashboard-api`, {
          params: { type: 'sales-chart' },
        });
        return response.data;
      } catch (error) {
        message.error('Không thể tải dữ liệu biểu đồ doanh thu: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useTopProductsQuery = () => {
  return useQuery<TopProduct[]>({
    queryKey: ['dashboard', 'top-products'],
    queryFn: async () => {
      try {
        const response = await axios.get<TopProduct[]>(`${API_URL}/dashboard-api`, {
          params: { type: 'top-products' },
        });
        return response.data;
      } catch (error) {
        message.error('Không thể tải dữ liệu sản phẩm bán chạy: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useOrderStatusQuery = () => {
  return useQuery<OrderStatus[]>({
    queryKey: ['dashboard', 'order-status'],
    queryFn: async () => {
      try {
        const response = await axios.get<OrderStatus[]>(`${API_URL}/dashboard-api`, {
          params: { type: 'order-status' },
        });
        return response.data;
      } catch (error) {
        message.error('Không thể tải dữ liệu trạng thái đơn hàng: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useLowStockQuery = () => {
  return useQuery<LowStock[]>({
    queryKey: ['dashboard', 'low-stock'],
    queryFn: async () => {
      try {
        const response = await axios.get<LowStock[]>(`${API_URL}/dashboard-api`, {
          params: { type: 'low-stock' },
        });
        return response.data;
      } catch (error) {
        message.error('Không thể tải dữ liệu sản phẩm tồn kho thấp: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};