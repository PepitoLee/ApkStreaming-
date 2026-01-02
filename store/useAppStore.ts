import { create } from 'zustand';
import { Show, UserProfile } from '../types';
import { CURRENT_USER } from '../constants/data';

interface AppState {
  user: UserProfile;
  myList: Show[];
  selectedVideo: Show | null;

  // Actions
  toggleMyList: (show: Show) => void;
  setSelectedVideo: (show: Show | null) => void;
  rechargeCoins: (amount: number) => void;
  isInMyList: (showId: string) => boolean;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: CURRENT_USER,
  myList: [],
  selectedVideo: null,

  toggleMyList: (show) => {
    set((state) => {
      const exists = state.myList.find((s) => s.id === show.id);
      if (exists) {
        return { myList: state.myList.filter((s) => s.id !== show.id) };
      }
      return { myList: [...state.myList, show] };
    });
  },

  setSelectedVideo: (show) => set({ selectedVideo: show }),

  rechargeCoins: (amount) => {
    set((state) => ({
      user: { ...state.user, coins: state.user.coins + amount },
    }));
  },

  isInMyList: (showId) => {
    return get().myList.some((s) => s.id === showId);
  },
}));
