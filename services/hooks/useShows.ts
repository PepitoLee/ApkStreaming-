import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryClient';
import { showsApi } from '../api/shows';
import { ShowWithCategories, ShowWithEpisodes } from '../../types/database';

// ============================================
// HOOKS
// ============================================

/**
 * Get the featured/hero show for home screen
 */
export function useFeaturedShow() {
  return useQuery({
    queryKey: queryKeys.shows.featured(),
    queryFn: showsApi.getFeaturedShow,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Get popular shows with infinite scroll
 */
export function usePopularShows(limit = 20) {
  return useInfiniteQuery({
    queryKey: queryKeys.shows.popular(),
    queryFn: ({ pageParam = 0 }) => showsApi.getPopularShows(pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === limit ? allPages.length : undefined,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get new shows
 */
export function useNewShows(limit = 20) {
  return useQuery({
    queryKey: queryKeys.shows.new(),
    queryFn: () => showsApi.getNewShows(limit),
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get ranked/top shows
 */
export function useRankedShows(limit = 10) {
  return useQuery({
    queryKey: queryKeys.shows.ranked(),
    queryFn: () => showsApi.getRankedShows(limit),
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get shows by category with infinite scroll
 */
export function useShowsByCategory(categorySlug: string, limit = 20) {
  return useInfiniteQuery({
    queryKey: queryKeys.shows.byCategory(categorySlug),
    queryFn: ({ pageParam = 0 }) =>
      showsApi.getShowsByCategory(categorySlug, pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === limit ? allPages.length : undefined,
    enabled: !!categorySlug,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Search shows
 */
export function useSearchShows(query: string, limit = 20) {
  return useQuery({
    queryKey: queryKeys.shows.search(query),
    queryFn: () => showsApi.searchShows(query, limit),
    enabled: query.length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes for search
  });
}

/**
 * Get a single show with all episodes
 */
export function useShowWithEpisodes(showId: string) {
  return useQuery({
    queryKey: queryKeys.shows.detail(showId),
    queryFn: () => showsApi.getShowWithEpisodes(showId),
    enabled: !!showId,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get a single show by slug
 */
export function useShowBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.shows.bySlug(slug),
    queryFn: () => showsApi.getShowBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get shorts feed (first episode of each show)
 */
export function useShortsFeed(limit = 10) {
  return useInfiniteQuery({
    queryKey: queryKeys.shows.shorts(),
    queryFn: ({ pageParam = 0 }) => showsApi.getShortsForFeed(pageParam, limit),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === limit ? allPages.length : undefined,
    staleTime: 2 * 60 * 1000,
  });
}

// ============================================
// HELPER HOOKS
// ============================================

/**
 * Get all shows as flat array from infinite query
 */
export function useFlatPopularShows(limit = 20) {
  const query = usePopularShows(limit);
  const shows = query.data?.pages.flat() ?? [];
  return { ...query, shows };
}

/**
 * Get all shorts as flat array from infinite query
 */
export function useFlatShortsFeed(limit = 10) {
  const query = useShortsFeed(limit);
  const shorts = query.data?.pages.flat() ?? [];
  return { ...query, shorts };
}
