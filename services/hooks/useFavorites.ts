import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryClient';
import { favoritesApi } from '../api/favorites';
import { useAuth } from '../../providers/AuthProvider';
import { ShowWithCategories } from '../../types/database';

// ============================================
// HOOKS
// ============================================

/**
 * Get user's favorite shows
 */
export function useFavorites() {
  const { user } = useAuth();

  return useQuery({
    queryKey: queryKeys.user.favorites(user?.id ?? ''),
    queryFn: () => favoritesApi.getFavorites(user!.id),
    enabled: !!user,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Get user's favorite show IDs (for quick lookup)
 */
export function useFavoriteIds() {
  const { user } = useAuth();

  return useQuery({
    queryKey: [...queryKeys.user.favorites(user?.id ?? ''), 'ids'],
    queryFn: () => favoritesApi.getFavoriteIds(user!.id),
    enabled: !!user,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Check if a show is in favorites
 */
export function useIsFavorite(showId: string) {
  const { data: favoriteIds } = useFavoriteIds();
  return favoriteIds?.has(showId) ?? false;
}

/**
 * Toggle favorite status
 */
export function useToggleFavorite() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (showId: string) => {
      if (!user) throw new Error('Must be logged in');
      return favoritesApi.toggleFavorite(user.id, showId);
    },
    onMutate: async (showId) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({
        queryKey: queryKeys.user.favorites(user?.id ?? ''),
      });

      // Snapshot previous value
      const previousIds = queryClient.getQueryData<Set<string>>([
        ...queryKeys.user.favorites(user?.id ?? ''),
        'ids',
      ]);

      // Optimistic update for IDs
      if (previousIds) {
        const newIds = new Set(previousIds);
        if (newIds.has(showId)) {
          newIds.delete(showId);
        } else {
          newIds.add(showId);
        }
        queryClient.setQueryData(
          [...queryKeys.user.favorites(user?.id ?? ''), 'ids'],
          newIds
        );
      }

      return { previousIds };
    },
    onError: (_err, _showId, context) => {
      // Rollback on error
      if (context?.previousIds) {
        queryClient.setQueryData(
          [...queryKeys.user.favorites(user?.id ?? ''), 'ids'],
          context.previousIds
        );
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.favorites(user?.id ?? ''),
      });
    },
  });
}

/**
 * Add to favorites
 */
export function useAddToFavorites() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (showId: string) => {
      if (!user) throw new Error('Must be logged in');
      return favoritesApi.addToFavorites(user.id, showId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.favorites(user?.id ?? ''),
      });
    },
  });
}

/**
 * Remove from favorites
 */
export function useRemoveFromFavorites() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (showId: string) => {
      if (!user) throw new Error('Must be logged in');
      return favoritesApi.removeFromFavorites(user.id, showId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.favorites(user?.id ?? ''),
      });
    },
  });
}
