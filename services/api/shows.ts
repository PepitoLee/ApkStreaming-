import { supabase } from '../../lib/supabase';
import { Show, ShowWithCategories, ShowWithEpisodes, Category } from '../../types/database';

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

function transformShowWithEpisodes(row: any): ShowWithEpisodes {
  const show = transformShow(row);
  return {
    ...show,
    episodes: row.episodes ?? [],
  };
}

// ============================================
// API FUNCTIONS
// ============================================

export const showsApi = {
  /**
   * Get the featured/hero show for the home screen
   */
  getFeaturedShow: async (): Promise<ShowWithCategories | null> => {
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*))
      `)
      .eq('is_featured', true)
      .eq('is_published', true)
      .order('updated_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // No rows
      throw error;
    }
    return transformShow(data);
  },

  /**
   * Get popular shows sorted by views
   */
  getPopularShows: async (page = 0, limit = 20): Promise<ShowWithCategories[]> => {
    const from = page * limit;
    const to = from + limit - 1;

    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*))
      `)
      .eq('is_published', true)
      .order('views_count', { ascending: false })
      .range(from, to);

    if (error) throw error;
    return data?.map(transformShow) ?? [];
  },

  /**
   * Get new shows (marked as new or recently added)
   */
  getNewShows: async (limit = 20): Promise<ShowWithCategories[]> => {
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*))
      `)
      .eq('is_published', true)
      .eq('is_new', true)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data?.map(transformShow) ?? [];
  },

  /**
   * Get ranked shows (with rank assigned)
   */
  getRankedShows: async (limit = 10): Promise<ShowWithCategories[]> => {
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*))
      `)
      .eq('is_published', true)
      .not('rating', 'is', null)
      .order('rating', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data?.map(transformShow) ?? [];
  },

  /**
   * Get shows by category slug
   */
  getShowsByCategory: async (categorySlug: string, page = 0, limit = 20): Promise<ShowWithCategories[]> => {
    const from = page * limit;
    const to = from + limit - 1;

    // First get category ID
    const { data: category } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', categorySlug)
      .single();

    if (!category) return [];

    // Get shows in that category
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories!inner(categories(*))
      `)
      .eq('is_published', true)
      .eq('show_categories.category_id', category.id)
      .order('views_count', { ascending: false })
      .range(from, to);

    if (error) throw error;
    return data?.map(transformShow) ?? [];
  },

  /**
   * Search shows by title
   */
  searchShows: async (query: string, limit = 20): Promise<ShowWithCategories[]> => {
    if (!query || query.length < 2) return [];

    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*))
      `)
      .eq('is_published', true)
      .ilike('title', `%${query}%`)
      .order('views_count', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data?.map(transformShow) ?? [];
  },

  /**
   * Get a single show by ID with all episodes
   */
  getShowWithEpisodes: async (showId: string): Promise<ShowWithEpisodes | null> => {
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*)),
        episodes(*)
      `)
      .eq('id', showId)
      .eq('is_published', true)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }

    // Sort episodes by episode_number
    if (data.episodes) {
      data.episodes.sort((a: any, b: any) => a.episode_number - b.episode_number);
    }

    return transformShowWithEpisodes(data);
  },

  /**
   * Get a single show by slug
   */
  getShowBySlug: async (slug: string): Promise<ShowWithEpisodes | null> => {
    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*)),
        episodes(*)
      `)
      .eq('slug', slug)
      .eq('is_published', true)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }

    if (data.episodes) {
      data.episodes.sort((a: any, b: any) => a.episode_number - b.episode_number);
    }

    return transformShowWithEpisodes(data);
  },

  /**
   * Increment view count for a show
   */
  incrementViews: async (showId: string): Promise<void> => {
    await supabase.rpc('increment_show_views', { show_id: showId });
  },

  /**
   * Get all shows for the shorts feed (first episode of each)
   */
  getShortsForFeed: async (page = 0, limit = 10): Promise<ShowWithEpisodes[]> => {
    const from = page * limit;
    const to = from + limit - 1;

    const { data, error } = await supabase
      .from('shows')
      .select(`
        *,
        show_categories(categories(*)),
        episodes!inner(*)
      `)
      .eq('is_published', true)
      .eq('episodes.episode_number', 1)
      .eq('episodes.is_published', true)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;
    return data?.map(transformShowWithEpisodes) ?? [];
  },
};
