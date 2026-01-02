import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is considered fresh for 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache data for 30 minutes
      gcTime: 30 * 60 * 1000,
      // Retry failed requests 2 times
      retry: 2,
      // Don't refetch on window focus in mobile
      refetchOnWindowFocus: false,
      // Refetch on reconnect
      refetchOnReconnect: true,
    },
    mutations: {
      // Retry mutations once
      retry: 1,
    },
  },
});

// Query keys factory for type-safe keys
export const queryKeys = {
  // Shows
  shows: {
    all: ['shows'] as const,
    featured: () => [...queryKeys.shows.all, 'featured'] as const,
    popular: () => [...queryKeys.shows.all, 'popular'] as const,
    new: () => [...queryKeys.shows.all, 'new'] as const,
    ranked: () => [...queryKeys.shows.all, 'ranked'] as const,
    byCategory: (slug: string) => [...queryKeys.shows.all, 'category', slug] as const,
    search: (query: string) => [...queryKeys.shows.all, 'search', query] as const,
    detail: (id: string) => [...queryKeys.shows.all, 'detail', id] as const,
  },

  // Episodes
  episodes: {
    all: ['episodes'] as const,
    byShow: (showId: string) => [...queryKeys.episodes.all, 'show', showId] as const,
    detail: (id: string) => [...queryKeys.episodes.all, 'detail', id] as const,
  },

  // Categories
  categories: {
    all: ['categories'] as const,
  },

  // User
  user: {
    profile: (userId: string) => ['user', userId, 'profile'] as const,
    favorites: (userId: string) => ['user', userId, 'favorites'] as const,
    watchHistory: (userId: string) => ['user', userId, 'watchHistory'] as const,
    continueWatching: (userId: string) => ['user', userId, 'continueWatching'] as const,
    unlocks: (userId: string) => ['user', userId, 'unlocks'] as const,
    transactions: (userId: string) => ['user', userId, 'transactions'] as const,
  },

  // Purchases
  purchases: {
    packages: ['purchases', 'packages'] as const,
  },
} as const;
