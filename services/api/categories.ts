import { supabase } from '../../lib/supabase';
import { Category } from '../../types/database';

// ============================================
// API FUNCTIONS
// ============================================

export const categoriesApi = {
  /**
   * Get all categories sorted by sort_order
   */
  getAllCategories: async (): Promise<Category[]> => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data ?? [];
  },

  /**
   * Get a single category by slug
   */
  getCategoryBySlug: async (slug: string): Promise<Category | null> => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  /**
   * Get categories with show count
   */
  getCategoriesWithCount: async (): Promise<(Category & { show_count: number })[]> => {
    const { data, error } = await supabase
      .from('categories')
      .select(`
        *,
        show_categories(count)
      `)
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return (data ?? []).map(cat => ({
      ...cat,
      show_count: cat.show_categories?.[0]?.count ?? 0,
    }));
  },
};
