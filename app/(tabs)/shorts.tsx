import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  ViewToken,
  StyleSheet,
} from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  Heart,
  MessageCircle,
  Share2,
  Plus,
  MoreHorizontal,
  Play,
  Layers,
} from 'lucide-react-native';
import { ALL_SHOWS } from '../../constants/data';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';
import { Show } from '../../types';
import { useAppStore } from '../../store/useAppStore';

const { height, width } = Dimensions.get('window');

// Video Item Component
const VideoItem = ({
  item,
  isActive,
  isLiked,
  onToggleLike,
}: {
  item: Show;
  isActive: boolean;
  isLiked: boolean;
  onToggleLike: () => void;
}) => {
  const player = useVideoPlayer(item.videoUrl || '', (player) => {
    player.loop = false;
    player.muted = false;
  });

  React.useEffect(() => {
    if (isActive && item.videoUrl) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player, item.videoUrl]);

  return (
    <View style={[styles.videoContainer, { height, width }]}>
      {/* Video/Image */}
      <View style={StyleSheet.absoluteFill}>
        {item.videoUrl ? (
          <VideoView
            player={player}
            style={styles.video}
            contentFit="cover"
            nativeControls={false}
          />
        ) : (
          <Image
            source={{ uri: item.thumbnail }}
            style={styles.thumbnailImage}
            resizeMode="cover"
            blurRadius={2}
          />
        )}
        {/* Gradient */}
        <View style={styles.gradient} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerPlaceholder} />
        <View style={styles.headerTabs}>
          <Text style={styles.headerTabInactive}>Siguiendo</Text>
          <View>
            <Text style={styles.headerTabActive}>Para ti</Text>
            <View style={styles.headerTabIndicator} />
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MoreHorizontal size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Right Actions */}
      <View style={styles.actionsContainer}>
        {/* Profile */}
        <View style={styles.profileContainer}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={{ uri: `https://i.pravatar.cc/150?u=${item.id}` }}
              style={styles.profileImage}
            />
          </View>
          <View style={styles.addButton}>
            <Plus size={10} color={COLORS.white} strokeWidth={4} />
          </View>
        </View>

        {/* Like */}
        <TouchableOpacity onPress={onToggleLike} style={styles.actionButton}>
          <Heart
            size={32}
            color={isLiked ? COLORS.secondary : COLORS.white}
            fill={isLiked ? COLORS.secondary : 'transparent'}
            strokeWidth={1.5}
          />
          <Text style={styles.actionText}>{item.likes}</Text>
        </TouchableOpacity>

        {/* Comments */}
        <View style={styles.actionButton}>
          <MessageCircle size={30} color={COLORS.white} fill="rgba(255,255,255,0.2)" strokeWidth={1.5} />
          <Text style={styles.actionText}>1.2k</Text>
        </View>

        {/* Episodes */}
        <TouchableOpacity style={styles.episodesButton}>
          <Layers size={26} color={COLORS.white} strokeWidth={1.5} />
        </TouchableOpacity>

        {/* Share */}
        <View style={styles.actionButton}>
          <Share2 size={30} color={COLORS.white} strokeWidth={1.5} />
          <Text style={styles.actionText}>Share</Text>
        </View>
      </View>

      {/* Bottom Info */}
      <View style={styles.bottomInfo}>
        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.tags[0]}</Text>
          </View>
          {item.isNew && (
            <View style={styles.newTag}>
              <Text style={styles.tagText}>Nuevo Ep.</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description || `Episodio ${item.episodes} - Momentos intensos...`}
          <Text style={styles.moreLink}> más</Text>
        </Text>

        <TouchableOpacity style={styles.watchButton}>
          <Play size={16} color={COLORS.white} fill={COLORS.white} />
          <Text style={styles.watchButtonText}>Ver Episodio Completo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ShortsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { toggleMyList, isInMyList } = useAppStore();

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
    []
  );

  const viewabilityConfigCallbackPairs = useRef([
    { viewabilityConfig, onViewableItemsChanged },
  ]).current;

  const renderItem = useCallback(({ item, index }: { item: Show; index: number }) => {
    const isActive = index === currentIndex;
    const isLiked = isInMyList(item.id);

    return (
      <VideoItem
        item={item}
        isActive={isActive}
        isLiked={isLiked}
        onToggleLike={() => toggleMyList(item)}
      />
    );
  }, [currentIndex, isInMyList, toggleMyList]);

  return (
    <FlatList
      data={ALL_SHOWS}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs}
      snapToInterval={height}
      decelerationRate="fast"
      bounces={false}
    />
  );
}

const styles = StyleSheet.create({
  videoContainer: {
    backgroundColor: COLORS.background,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    opacity: 0.5,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
    backgroundColor: COLORS.overlayDark,
  },
  header: {
    position: 'absolute',
    top: 48,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  headerPlaceholder: {
    width: 40,
  },
  headerTabs: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  headerTabInactive: {
    color: COLORS.textSecondary,
    fontWeight: '500',
    opacity: 0.8,
  },
  headerTabActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  headerTabIndicator: {
    width: 16,
    height: 2,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    marginHorizontal: 'auto',
    marginTop: SPACING.xs,
    alignSelf: 'center',
  },
  moreButton: {
    padding: SPACING.sm,
  },
  actionsContainer: {
    position: 'absolute',
    right: SPACING.sm,
    bottom: 128,
    alignItems: 'center',
    gap: SPACING.xl,
  },
  profileContainer: {
    position: 'relative',
    marginBottom: SPACING.md,
  },
  profileImageWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.white,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -8,
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.full,
    padding: 2,
  },
  actionButton: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  actionText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  episodesButton: {
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.borderLight,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 96,
    left: 0,
    right: 80,
    paddingHorizontal: SPACING.lg,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  tag: {
    backgroundColor: COLORS.borderMedium,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm - 2,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  newTag: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm - 2,
  },
  tagText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZES.xl,
    marginBottom: SPACING.sm,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    opacity: 0.95,
  },
  moreLink: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  watchButton: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.borderMedium,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
  },
  watchButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});
