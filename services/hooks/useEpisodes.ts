import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryClient';
import { episodesApi } from '../api/episodes';
import { useAuth } from '../../providers/AuthProvider';

// ============================================
// HOOKS
// ============================================

/**
 * Get all episodes for a show
 */
export function useEpisodesByShow(showId: string) {
  return useQuery({
    queryKey: queryKeys.episodes.byShow(showId),
    queryFn: () => episodesApi.getEpisodesByShow(showId),
    enabled: !!showId,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get a single episode by ID
 */
export function useEpisode(episodeId: string) {
  return useQuery({
    queryKey: queryKeys.episodes.detail(episodeId),
    queryFn: () => episodesApi.getEpisodeById(episodeId),
    enabled: !!episodeId,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get first episode of a show (for shorts feed)
 */
export function useFirstEpisode(showId: string) {
  return useQuery({
    queryKey: [...queryKeys.episodes.byShow(showId), 'first'],
    queryFn: () => episodesApi.getFirstEpisode(showId),
    enabled: !!showId,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Get episodes with user progress
 */
export function useEpisodesWithProgress(showId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: [...queryKeys.episodes.byShow(showId), 'progress', user?.id],
    queryFn: () => episodesApi.getEpisodesWithProgress(showId, user!.id),
    enabled: !!showId && !!user,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Check if an episode is unlocked
 */
export function useIsEpisodeUnlocked(episodeId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['episodeUnlock', episodeId, user?.id],
    queryFn: () => episodesApi.isEpisodeUnlocked(user!.id, episodeId),
    enabled: !!episodeId && !!user,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Unlock an episode mutation
 */
export function useUnlockEpisode() {
  const queryClient = useQueryClient();
  const { user, refreshProfile } = useAuth();

  return useMutation({
    mutationFn: (episodeId: string) => {
      if (!user) throw new Error('Must be logged in');
      return episodesApi.unlockEpisode(user.id, episodeId);
    },
    onSuccess: async (result, episodeId) => {
      if (result.success) {
        // Refresh user profile (coins updated)
        await refreshProfile();

        // Invalidate episode-related queries
        queryClient.invalidateQueries({
          queryKey: ['episodeUnlock', episodeId],
        });
        queryClient.invalidateQueries({
          predicate: (query) =>
            query.queryKey[0] === 'episodes' && query.queryKey.includes('progress'),
        });
      }
    },
  });
}

/**
 * Increment episode views (fire and forget)
 */
export function useIncrementEpisodeViews() {
  return useMutation({
    mutationFn: episodesApi.incrementViews,
  });
}

// ============================================
// HELPER HOOKS
// ============================================

/**
 * Get next episode in a show
 */
export function useNextEpisode(showId: string, currentEpisodeNumber: number) {
  const { data: episodes } = useEpisodesByShow(showId);

  const nextEpisode = episodes?.find(
    (ep) => ep.episode_number === currentEpisodeNumber + 1
  );

  return nextEpisode ?? null;
}

/**
 * Get previous episode in a show
 */
export function usePreviousEpisode(showId: string, currentEpisodeNumber: number) {
  const { data: episodes } = useEpisodesByShow(showId);

  const prevEpisode = episodes?.find(
    (ep) => ep.episode_number === currentEpisodeNumber - 1
  );

  return prevEpisode ?? null;
}
