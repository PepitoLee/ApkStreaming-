// Database types for Supabase - Auto-generated from schema

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: Category;
        Insert: Omit<Category, 'id' | 'created_at'>;
        Update: Partial<Omit<Category, 'id'>>;
      };
      shows: {
        Row: Show;
        Insert: Omit<Show, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Show, 'id'>>;
      };
      episodes: {
        Row: Episode;
        Insert: Omit<Episode, 'id' | 'created_at'>;
        Update: Partial<Omit<Episode, 'id'>>;
      };
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Profile, 'id'>>;
      };
      user_favorites: {
        Row: UserFavorite;
        Insert: Omit<UserFavorite, 'created_at'>;
        Update: Partial<UserFavorite>;
      };
      watch_history: {
        Row: WatchHistory;
        Insert: Omit<WatchHistory, 'id'>;
        Update: Partial<Omit<WatchHistory, 'id'>>;
      };
      user_unlocks: {
        Row: UserUnlock;
        Insert: Omit<UserUnlock, 'unlocked_at'>;
        Update: Partial<UserUnlock>;
      };
      coin_packages: {
        Row: CoinPackage;
        Insert: Omit<CoinPackage, 'id' | 'created_at'>;
        Update: Partial<Omit<CoinPackage, 'id'>>;
      };
      transactions: {
        Row: Transaction;
        Insert: Omit<Transaction, 'id' | 'created_at'>;
        Update: Partial<Omit<Transaction, 'id'>>;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Omit<Subscription, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Subscription, 'id'>>;
      };
    };
  };
}

// ============================================
// TABLE TYPES
// ============================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  sort_order: number;
  created_at: string;
}

export interface Show {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  thumbnail_url: string;
  banner_url: string | null;
  total_episodes: number;
  is_new: boolean;
  is_dubbed: boolean;
  is_featured: boolean;
  is_published: boolean;
  views_count: number;
  likes_count: number;
  rating: number | null;
  coin_cost: number;
  created_at: string;
  updated_at: string;
}

export interface Episode {
  id: string;
  show_id: string;
  episode_number: number;
  season_number: number;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
  video_url: string;
  duration_seconds: number | null;
  is_free: boolean;
  coin_cost: number;
  views_count: number;
  likes_count: number;
  is_published: boolean;
  created_at: string;
}

export interface Profile {
  id: string; // References auth.users.id
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  coins: number;
  bonus_coins: number;
  is_premium: boolean;
  premium_expires_at: string | null;
  is_admin: boolean;
  total_watch_time_seconds: number;
  shows_completed: number;
  created_at: string;
  updated_at: string;
}

export interface UserFavorite {
  user_id: string;
  show_id: string;
  created_at: string;
}

export interface WatchHistory {
  id: string;
  user_id: string;
  episode_id: string;
  show_id: string;
  progress_seconds: number;
  duration_seconds: number;
  completed: boolean;
  last_watched_at: string;
}

export interface UserUnlock {
  user_id: string;
  episode_id: string;
  unlocked_at: string;
}

export interface CoinPackage {
  id: string;
  name: string;
  coins: number;
  bonus_coins: number;
  price_usd: number;
  ios_product_id: string | null;
  android_product_id: string | null;
  is_popular: boolean;
  is_best_value: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  package_id: string | null;
  coins_credited: number;
  bonus_credited: number;
  amount_usd: number | null;
  platform: 'ios' | 'android' | 'bonus' | 'admin';
  receipt_data: string | null;
  transaction_id: string | null;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  ios_product_id: string | null;
  android_product_id: string | null;
  platform: 'ios' | 'android';
  status: 'active' | 'cancelled' | 'expired' | 'grace_period';
  current_period_start: string;
  current_period_end: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// FRONTEND TRANSFORMED TYPES
// ============================================

export interface ShowWithCategories extends Show {
  categories: Category[];
}

export interface ShowWithEpisodes extends ShowWithCategories {
  episodes: Episode[];
}

export interface EpisodeWithProgress extends Episode {
  progress?: number; // 0-100 percentage
  is_unlocked?: boolean;
  is_watched?: boolean;
}

export interface ProfileWithStats extends Profile {
  favorites_count?: number;
  watching_count?: number;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  details?: unknown;
}

// ============================================
// ENUMS & CONSTANTS
// ============================================

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
  GRACE_PERIOD: 'grace_period',
} as const;

export const PLATFORM = {
  IOS: 'ios',
  ANDROID: 'android',
  BONUS: 'bonus',
  ADMIN: 'admin',
} as const;

// Free episodes threshold
export const FREE_EPISODES_COUNT = 4;

// Default coin costs
export const DEFAULT_EPISODE_COST = 30;
export const DEFAULT_SHOW_UNLOCK_DISCOUNT = 0.8; // 20% discount for unlocking all
