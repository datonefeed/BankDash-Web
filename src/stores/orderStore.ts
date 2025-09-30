import { create } from 'zustand';

const getInitialFilters = (): OrderState['filters'] => {
  if (typeof window === 'undefined') {
    return { page: 1, limit: 10 };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    page: parseInt(params.get('page') || '1', 10) || 1,
    limit: parseInt(params.get('limit') || '10', 10) || 10,
    search: params.get('search') || undefined,
    status: params.get('status') || undefined,
    payment_status: params.get('payment_status') || undefined,
  };
};

interface OrderState {
  filters: {
    page: number;
    limit: number;
    search?: string;
    status?: string;
    payment_status?: string;
  };
  setFilters: (filters: Partial<OrderState['filters']>) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  filters: getInitialFilters(),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
}));