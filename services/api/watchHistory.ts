import { supabase } from '../../lib/supabase';
import { WatchHistory, ShowWithCategories, Episode } from '../../types/database';

// ============================================
// TYPES
// ============================================

export interface ContinueWatchingItem {
  show: ShowWithCategories;
  episode: Episode;
  progress_seconds: number;
  progress_percent: number;
  last_watched_at: string;
}

// ============================================
// API FUNCTIONS
// ============================================

export const watchHistoryApi = {
  /**
   * Update watch progress for an episode
   */
  updateProgress: async (
    userId: string,
    episodeId: string,
    showId: string,
    progressSeconds: number,
    durationSeconds: number,
    completed = false
  ): Promise<void> => {
    const { error } = await supabase
      .from('watch_history')
      .upsert(
        {
          user_id: userId,
          episode_id: episodeId,
          show_id: showId,
          progress_seconds: progressSeconds,
          duration_seconds: durationSeconds,
          completed,
          last_watched_at: new Date().toISOString(),
        },
        {
          onConflict: 'user_id,episode_id',
        }
      );

    if (error) throw error;

    // Update user's total watch time
    await supabase.rpc('update_user_watch_time', {
      p_user_id: userId,
      p_seconds: progressSeconds,
    });
  },

  /**
   * Mark an episode as completed
   */
  markAsCompleted: async (
    userId: string,
    episodeId: string,
    showId: string,
    durationSeconds: number
  ): Promise<void> => {
    await watchHistoryApi.updateProgress(
      userId,
      episodeId,
      showId,
      durationSeconds,
      durationSeconds,
      true
    );

    // Check if all episodes are completed
    const { data: show } = await supabase
      .from('shows')
      .select('total_episodes')
      .eq('id', showId)
      .single();

    const { count } = await supabase
      .from('watch_history')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('show_id', showId)
      .eq('completed', true);

    if (show && count && count >= show.total_episodes) {
      // Increment user's shows_completed count
      await supabase.rpc('increment_user_shows_completed', { p_user_id: userId });
    }
  },

  /**
   * Get progress for a specific episode
   */
  getEpisodeProgress: async (
    userId: string,
    episodeId: string
  ): Promise<WatchHistory | null> => {
    const { data, error } = await supabase
      .from('watch_history')
      .select('*')
      .eq('user_id', userId)
      .eq('episode_id', episodeId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  /**
   * Get continue watching list for home screen
   */
  getContinueWatching: async (
    userId: string,
    limit = 10
  ): Promise<ContinueWatchingItem[]> => {
    // Get recent watch history (not completed)
    const { data, error } = await supabase
      .from('watch_history')
      .select(`
        *,
        episodes(*),
        shows(
          *,
          show_categories(categories(*))
        )
      `)
      .eq('user_id', userId)
      .eq('completed', false)
      .gt('progress_seconds', 0)
      .order('last_watched_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    if (!data) return [];

    return data.map((item): ContinueWatchingItem => ({
      show: {
        ...(item.shows as any),
        categories: (item.shows as any)?.show_categories?.map((sc: any) => sc.categories) ?? [],
      },
      episode: item.episodes as Episode,
      progress_seconds: item.progress_seconds,
      progress_percent: item.duration_seconds > 0
        ? Math.round((item.progress_seconds / item.duration_seconds) * 100)
        : 0,
      last_watched_at: item.last_watched_at,
    }));
  },

  /**
   * Get user's full watch history
   */
  getWatchHistory: async (
    userId: string,
    page = 0,
    limit = 20
  ): Promise<WatchHistory[]> => {
    const from = page * limit;
    const to = from + limit - 1;

    const { data, error } = await supabase
      .from('watch_history')
      .select('*')
      .eq('user_id', userId)
      .order('last_watched_at', { ascending: false })
      .range(from, to);

    if (error) throw error;
    return data ?? [];
  },

  /**
   * Get last watched episode for a show
   */
  getLastWatchedEpisode: async (
    userId: string,
    showId: string
  ): Promise<WatchHistory | null> => {
    const { data, error } = await supabase
      .from('watch_history')
      .select('*')
      .eq('user_id', userId)
      .eq('show_id', showId)
      .order('last_watched_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  /**
   * Clear watch history for a show
   */
  clearShowHistory: async (userId: string, showId: string): Promise<void> => {
    const { error } = await supabase
      .from('watch_history')
      .delete()
      .eq('user_id', userId)
      .eq('show_id', showId);

    if (error) throw error;
  },
};
