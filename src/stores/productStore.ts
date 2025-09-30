import { create } from 'zustand';

const getInitialFilters = (): ProductState['filters'] => {
  if (typeof window === 'undefined') {
    return { page: 1, limit: 5, sort_by: 'created_at', sort_order: 'desc' };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    page: parseInt(params.get('page') || '1', 10) || 1,
    limit: parseInt(params.get('limit') || '5', 10) || 5,
    search: params.get('search') || undefined,
    category: params.get('category') || undefined,
    is_active: params.get('is_active') ? params.get('is_active') === 'true' : undefined,
    sort_by: params.get('sort_by') || 'created_at',
    sort_order: (params.get('sort_order') as 'asc' | 'desc') || 'desc',
  };
};

interface ProductState {
  filters: {
    page: number;
    limit: number;
    search?: string;
    category?: string;
    is_active?: boolean;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  };
  setFilters: (filters: Partial<ProductState['filters']>) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  filters: getInitialFilters(),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
}));