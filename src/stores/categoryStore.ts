import { create } from 'zustand';

const getInitialFilters = (): CategoryState['filters'] => {
  if (typeof window === 'undefined') {
    return { page: 1, limit: 5 };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    page: parseInt(params.get('page') || '1', 5) || 1,
    limit: parseInt(params.get('limit') || '5', 5) || 5,
    search: params.get('search') || undefined,
  };
};

interface CategoryState {
  filters: {
    page: number;
    limit: number;
    search?: string;
  };
  setFilters: (filters: Partial<CategoryState['filters']>) => void;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  filters: getInitialFilters(),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
}));