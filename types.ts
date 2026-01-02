export interface Show {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl?: string;
  episodes: number;
  totalEpisodes: number;
  tags: string[];
  views: string;
  isNew?: boolean;
  isDubbed?: boolean;
  rank?: number;
  description?: string;
  likes: string;
}

export interface MenuItem {
  id: string;
  icon: string;
  label: string;
  badge?: string;
}

export type TabType = 'home' | 'shorts' | 'premium' | 'list' | 'profile';

export type HomeTabType = 'popular' | 'new' | 'categories' | 'rankings';

export interface UserProfile {
  username: string;
  uid: string;
  avatar: string;
  coins: number;
  bonuses: number;
}
