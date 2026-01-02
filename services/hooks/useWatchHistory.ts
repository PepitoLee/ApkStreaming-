import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../lib/queryClient';
import { watchHistoryApi, ContinueWatchingItem } from '../api/watchHistory';
import { useAuth } from '../../providers/AuthProvider';

// ============================================
// HOOKS
// ============================================

/**
 * Get continue watching list for home screen
 */
export function useContinueWatching(limit = 10) {
  const { user } = useAuth();

  return useQuery({
    queryKey: queryKeys.user.continueWatching(user?.id ?? ''),
    queryFn: () => watchHistoryApi.getContinueWatching(user!.id, limit),
    enabled: !!user,
    staleTime: 1 * 60 * 1000, // 1 minute (changes often)
  });
}

/**
 * Get full watch history with pagination
 */
export function useWatchHistory(page = 0, limit = 20) {
  const { user } = useAuth();

  return useQuery({
    queryKey: [...queryKeys.user.watchHistory(user?.id ?? ''), page],
    queryFn: () => watchHistoryApi.getWatchHistory(user!.id, page, limit),
    enabled: !!user,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Get progress for a specific episode
 */
export function useEpisodeProgress(episodeId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['episodeProgress', episodeId, user?.id],
    queryFn: () => watchHistoryApi.getEpisodeProgress(user!.id, episodeId),
    enabled: !!episodeId && !!user,
    staleTime: 1 * 60 * 1000,
  });
}

/**
 * Get last watched episode for a show
 */
export function useLastWatchedEpisode(showId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['lastWatched', showId, user?.id],
    queryFn: () => watchHistoryApi.getLastWatchedEpisode(user!.id, showId),
    enabled: !!showId && !!user,
    staleTime: 1 * 60 * 1000,
  });
}

/**
 * Update watch progress mutation
 */
export function useUpdateProgress() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: ({
      episodeId,
      showId,
      progressSeconds,
      durationSeconds,
      completed = false,
    }: {
      episodeId: string;
      showId: string;
      progressSeconds: number;
      durationSeconds: number;
      completed?: boolean;
    }) => {
      if (!user) throw new Error('Must be logged in');
      return watchHistoryApi.updateProgress(
        user.id,
        episodeId,
        showId,
        progressSeconds,
        durationSeconds,
        completed
      );
    },
    onSuccess: (_, variables) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({
        queryKey: ['episodeProgress', variables.episodeId],
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.continueWatching(user?.id ?? ''),
      });
      queryClient.invalidateQueries({
        queryKey: ['lastWatched', variables.showId],
      });
    },
  });
}

/**
 * Mark episode as completed
 */
export function useMarkAsCompleted() {
  const queryClient = useQueryClient();
  const { user, refreshProfile } = useAuth();

  return useMutation({
    mutationFn: ({
      episodeId,
      showId,
      durationSeconds,
    }: {
      episodeId: string;
      showId: string;
      durationSeconds: number;
    }) => {
      if (!user) throw new Error('Must be logged in');
      return watchHistoryApi.markAsCompleted(
        user.id,
        episodeId,
        showId,
        durationSeconds
      );
    },
    onSuccess: async (_, variables) => {
      // Refresh profile (shows_completed might have changed)
      await refreshProfile();

      // Invalidate queries
      queryClient.invalidateQueries({
        queryKey: ['episodeProgress', variables.episodeId],
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.continueWatching(user?.id ?? ''),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.watchHistory(user?.id ?? ''),
      });
    },
  });
}

/**
 * Clear watch history for a show
 */
export function useClearShowHistory() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (showId: string) => {
      if (!user) throw new Error('Must be logged in');
      return watchHistoryApi.clearShowHistory(user.id, showId);
    },
    onSuccess: (_, showId) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.continueWatching(user?.id ?? ''),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.user.watchHistory(user?.id ?? ''),
      });
      queryClient.invalidateQueries({
        queryKey: ['lastWatched', showId],
      });
    },
  });
}

// ============================================
// HELPER HOOKS
// ============================================

/**
 * Check if user is currently watching any show
 */
export function useHasContinueWatching() {
  const { data } = useContinueWatching(1);
  return (data?.length ?? 0) > 0;
}

/**
 * Get resume point for a show (episode + progress)
 */
export function useResumePoint(showId: string) {
  const { data: lastWatched, isLoading } = useLastWatchedEpisode(showId);

  if (isLoading) return { isLoading: true, resumePoint: null };

  if (!lastWatched) {
    return {
      isLoading: false,
      resumePoint: null,
      isNewShow: true,
    };
  }

  return {
    isLoading: false,
    resumePoint: {
      episodeId: lastWatched.episode_id,
      progressSeconds: lastWatched.progress_seconds,
      completed: lastWatched.completed,
    },
    isNewShow: false,
  };
}
