// ============================================
// HOOKS INDEX - Re-export all hooks
// ============================================

// Shows
export {
  useFeaturedShow,
  usePopularShows,
  useNewShows,
  useRankedShows,
  useShowsByCategory,
  useSearchShows,
  useShowWithEpisodes,
  useShowBySlug,
  useShortsFeed,
  useFlatPopularShows,
  useFlatShortsFeed,
} from './useShows';

// Episodes
export {
  useEpisodesByShow,
  useEpisode,
  useFirstEpisode,
  useEpisodesWithProgress,
  useIsEpisodeUnlocked,
  useUnlockEpisode,
  useIncrementEpisodeViews,
  useNextEpisode,
  usePreviousEpisode,
} from './useEpisodes';

// Categories
export {
  useCategories,
  useCategoryBySlug,
  useCategoriesWithCount,
} from './useCategories';

// Favorites
export {
  useFavorites,
  useFavoriteIds,
  useIsFavorite,
  useToggleFavorite,
  useAddToFavorites,
  useRemoveFromFavorites,
} from './useFavorites';

// Watch History
export {
  useContinueWatching,
  useWatchHistory,
  useEpisodeProgress,
  useLastWatchedEpisode,
  useUpdateProgress,
  useMarkAsCompleted,
  useClearShowHistory,
  useHasContinueWatching,
  useResumePoint,
} from './useWatchHistory';
