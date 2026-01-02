import { supabase } from '../../lib/supabase';
import { Episode, EpisodeWithProgress, FREE_EPISODES_COUNT } from '../../types/database';

// ============================================
// API FUNCTIONS
// ============================================

export const episodesApi = {
  /**
   * Get all episodes for a show
   */
  getEpisodesByShow: async (showId: string): Promise<Episode[]> => {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .eq('show_id', showId)
      .eq('is_published', true)
      .order('season_number', { ascending: true })
      .order('episode_number', { ascending: true });

    if (error) throw error;
    return data ?? [];
  },

  /**
   * Get a single episode by ID
   */
  getEpisodeById: async (episodeId: string): Promise<Episode | null> => {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .eq('id', episodeId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  /**
   * Get first episode of a show (for shorts feed)
   */
  getFirstEpisode: async (showId: string): Promise<Episode | null> => {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .eq('show_id', showId)
      .eq('is_published', true)
      .order('episode_number', { ascending: true })
      .limit(1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  /**
   * Get episodes with user progress
   */
  getEpisodesWithProgress: async (
    showId: string,
    userId: string
  ): Promise<EpisodeWithProgress[]> => {
    // Get episodes
    const { data: episodes, error: episodesError } = await supabase
      .from('episodes')
      .select('*')
      .eq('show_id', showId)
      .eq('is_published', true)
      .order('season_number', { ascending: true })
      .order('episode_number', { ascending: true });

    if (episodesError) throw episodesError;
    if (!episodes) return [];

    // Get user's watch history for these episodes
    const episodeIds = episodes.map(e => e.id);
    const { data: watchHistory } = await supabase
      .from('watch_history')
      .select('*')
      .eq('user_id', userId)
      .in('episode_id', episodeIds);

    // Get user's unlocked episodes
    const { data: unlocks } = await supabase
      .from('user_unlocks')
      .select('episode_id')
      .eq('user_id', userId)
      .in('episode_id', episodeIds);

    const unlockedIds = new Set(unlocks?.map(u => u.episode_id) ?? []);
    const historyMap = new Map(watchHistory?.map(h => [h.episode_id, h]) ?? []);

    // Combine data
    return episodes.map((episode): EpisodeWithProgress => {
      const history = historyMap.get(episode.id);
      const isUnlocked = episode.is_free ||
                         episode.episode_number <= FREE_EPISODES_COUNT ||
                         unlockedIds.has(episode.id);

      let progress = 0;
      if (history && episode.duration_seconds) {
        progress = Math.round((history.progress_seconds / episode.duration_seconds) * 100);
      }

      return {
        ...episode,
        progress,
        is_unlocked: isUnlocked,
        is_watched: history?.completed ?? false,
      };
    });
  },

  /**
   * Check if user has unlocked an episode
   */
  isEpisodeUnlocked: async (userId: string, episodeId: string): Promise<boolean> => {
    // First check if episode is free
    const { data: episode } = await supabase
      .from('episodes')
      .select('is_free, episode_number')
      .eq('id', episodeId)
      .single();

    if (episode?.is_free || (episode?.episode_number ?? 0) <= FREE_EPISODES_COUNT) {
      return true;
    }

    // Check if user has unlocked it
    const { count } = await supabase
      .from('user_unlocks')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('episode_id', episodeId);

    return (count ?? 0) > 0;
  },

  /**
   * Unlock an episode (deduct coins)
   */
  unlockEpisode: async (
    userId: string,
    episodeId: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Get episode cost
    const { data: episode } = await supabase
      .from('episodes')
      .select('coin_cost, show_id')
      .eq('id', episodeId)
      .single();

    if (!episode) {
      return { success: false, error: 'Episode not found' };
    }

    // Get user's coins
    const { data: profile } = await supabase
      .from('profiles')
      .select('coins, bonus_coins')
      .eq('id', userId)
      .single();

    if (!profile) {
      return { success: false, error: 'User not found' };
    }

    const totalCoins = profile.coins + profile.bonus_coins;
    if (totalCoins < episode.coin_cost) {
      return { success: false, error: 'Not enough coins' };
    }

    // Deduct coins (first from bonus, then from regular)
    let remainingCost = episode.coin_cost;
    let newBonusCoins = profile.bonus_coins;
    let newCoins = profile.coins;

    if (newBonusCoins >= remainingCost) {
      newBonusCoins -= remainingCost;
    } else {
      remainingCost -= newBonusCoins;
      newBonusCoins = 0;
      newCoins -= remainingCost;
    }

    // Update user's coins
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ coins: newCoins, bonus_coins: newBonusCoins })
      .eq('id', userId);

    if (updateError) {
      return { success: false, error: 'Failed to deduct coins' };
    }

    // Add unlock record
    const { error: unlockError } = await supabase
      .from('user_unlocks')
      .insert({ user_id: userId, episode_id: episodeId });

    if (unlockError) {
      // Rollback coins
      await supabase
        .from('profiles')
        .update({ coins: profile.coins, bonus_coins: profile.bonus_coins })
        .eq('id', userId);
      return { success: false, error: 'Failed to unlock episode' };
    }

    return { success: true };
  },

  /**
   * Increment view count for an episode
   */
  incrementViews: async (episodeId: string): Promise<void> => {
    await supabase.rpc('increment_episode_views', { episode_id: episodeId });
  },
};
