import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchOrders, createOrder, fetchOrderById, updateOrder, deleteOrder } from '../api/orders';
import type { OrderDetail, OrderUpdate, OrderListResponse } from '../types/order';

export const useOrderListQuery = (filters: {
  page: number;
  limit: number;
  search?: string;
  status?: string;
  payment_status?: string;
}) => {
  return useQuery<OrderListResponse>({
    queryKey: ['orders', filters],
    queryFn: () => fetchOrders(filters),
    staleTime: 5 * 60 * 1000,
  });
};

export const useOrderQuery = (id: string) => {
  return useQuery<OrderDetail>({
    queryKey: ['order', id],
    queryFn: () => fetchOrderById(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });
};

export const useCreateOrderMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

export const useUpdateOrderMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, order }: { id: string; order: OrderUpdate }) => updateOrder(id, order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
};

export const useDeleteOrderMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
};