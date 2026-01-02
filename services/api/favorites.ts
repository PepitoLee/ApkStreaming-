import { supabase } from '../../lib/supabase';
import { ShowWithCategories, UserFavorite } from '../../types/database';

// ============================================
// TRANSFORM FUNCTIONS
// ============================================

function transformShow(row: any): ShowWithCategories {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description,
    thumbnail_url: row.thumbnail_url,
    banner_url: row.banner_url,
    total_episodes: row.total_episodes,
    is_new: row.is_new,
    is_dubbed: row.is_dubbed,
    is_featured: row.is_featured,
    is_published: row.is_published,
    views_count: row.views_count,
    likes_count: row.likes_count,
    rating: row.rating,
    coin_cost: row.coin_cost,
    created_at: row.created_at,
    updated_at: row.updated_at,
    categories: row.show_categories?.map((sc: any) => sc.categories) ?? [],
  };
}

// ============================================
// API FUNCTIONS
// ============================================

export const favoritesApi = {
  /**
   * Get all favorites for a user
   */
  getFavorites: async (userId: string): Promise<ShowWithCategories[]> => {
    const { data, error } = await supabase
      .from('user_favorites')
      .select(`
        show_id,
        created_at,
        shows(
          *,
          show_categories(categories(*))
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data ?? [])
      .filter(f => f.shows !== null)
      .map(f => transformShow(f.shows));
  },

  /**
   * Add a show to favorites
   */
  addToFavorites: async (userId: string, showId: string): Promise<void> => {
    const { error } = await supabase
      .from('user_favorites')
      .insert({ user_id: userId, show_id: showId });

    if (error && error.code !== '23505') { // Ignore duplicate key error
      throw error;
    }

    // Increment likes count on show
    await supabase.rpc('increment_show_likes', { show_id: showId });
  },

  /**
   * Remove a show from favorites
   */
  removeFromFavorites: async (userId: string, showId: string): Promise<void> => {
    const { error } = await supabase
      .from('user_favorites')
      .delete()
      .eq('user_id', userId)
      .eq('show_id', showId);

    if (error) throw error;

    // Decrement likes count on show
    await supabase.rpc('decrement_show_likes', { show_id: showId });
  },

  /**
   * Check if a show is in user's favorites
   */
  isFavorite: async (userId: string, showId: string): Promise<boolean> => {
    const { count, error } = await supabase
      .from('user_favorites')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('show_id', showId);

    if (error) throw error;
    return (count ?? 0) > 0;
  },

  /**
   * Toggle favorite status
   */
  toggleFavorite: async (userId: string, showId: string): Promise<boolean> => {
    const isFav = await favoritesApi.isFavorite(userId, showId);

    if (isFav) {
      await favoritesApi.removeFromFavorites(userId, showId);
      return false;
    } else {
      await favoritesApi.addToFavorites(userId, showId);
      return true;
    }
  },

  /**
   * Get favorite show IDs (for quick lookup)
   */
  getFavoriteIds: async (userId: string): Promise<Set<string>> => {
    const { data, error } = await supabase
      .from('user_favorites')
      .select('show_id')
      .eq('user_id', userId);

    if (error) throw error;
    return new Set(data?.map(f => f.show_id) ?? []);
  },
};
