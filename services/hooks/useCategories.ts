import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryClient';
import { categoriesApi } from '../api/categories';

// ============================================
// HOOKS
// ============================================

/**
 * Get all categories
 */
export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: categoriesApi.getAllCategories,
    staleTime: 30 * 60 * 1000, // 30 minutes (categories change rarely)
  });
}

/**
 * Get a category by slug
 */
export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.categories.bySlug(slug),
    queryFn: () => categoriesApi.getCategoryBySlug(slug),
    enabled: !!slug,
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Get categories with show counts
 */
export function useCategoriesWithCount() {
  return useQuery({
    queryKey: [...queryKeys.categories.all, 'withCount'],
    queryFn: categoriesApi.getCategoriesWithCount,
    staleTime: 10 * 60 * 1000, // 10 minutes (counts change more often)
  });
}
