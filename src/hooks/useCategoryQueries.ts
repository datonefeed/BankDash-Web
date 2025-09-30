import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchCategories, createCategory, updateCategory, deleteCategory, fetchCategoryById } from '../api/categories';
import type { Category, CategoryInput } from '../types/category';

export const useCategoryListQuery = (params: { include_count?: boolean } = {}) => {
  return useQuery<Category[]>({
    queryKey: ['categories', params],
    queryFn: () => fetchCategories(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCategoryQuery = (id: string) => {
  return useQuery<Category>({
    queryKey: ['category', id],
    queryFn: () => fetchCategoryById(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });
};

export const useCreateCategoryMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
};

export const useUpdateCategoryMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, category }: { id: string; category: CategoryInput }) => updateCategory(id, category),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
};

export const useDeleteCategoryMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
};