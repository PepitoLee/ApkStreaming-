import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  ViewToken,
  Modal,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  Heart,
  MessageCircle,
  Share2,
  Plus,
  ArrowLeft,
  MoreHorizontal,
  Play,
  Layers,
  X,
  Lock,
} from 'lucide-react-native';
import { ALL_SHOWS } from '../../constants/data';
import { Show } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';

const { height, width } = Dimensions.get('window');

// Video Item Component
const VideoItem = ({
  item,
  isActive,
  isLiked,
  onToggleLike,
  onOpenEpisodes,
}: {
  item: Show;
  isActive: boolean;
  isLiked: boolean;
  onToggleLike: () => void;
  onOpenEpisodes: () => void;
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
        <TouchableOpacity onPress={onOpenEpisodes} style={styles.episodesButton}>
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
            <Text style={styles.tagText}>
              {item.tags[0]}
            </Text>
          </View>
          {item.isNew && (
            <View style={styles.newTag}>
              <Text style={styles.tagText}>
                Nuevo Ep.
              </Text>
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

export default function ShortDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { toggleMyList, isInMyList } = useAppStore();

  const startIndex = useMemo(() => {
    const idx = ALL_SHOWS.findIndex((s) => s.id === id);
    return idx !== -1 ? idx : 0;
  }, [id]);

  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [showEpisodesModal, setShowEpisodesModal] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const currentShow = ALL_SHOWS[currentIndex];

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
        onOpenEpisodes={() => setShowEpisodesModal(true)}
      />
    );
  }, [currentIndex, isInMyList, toggleMyList]);

  const renderEpisodeItem = useCallback(({ index }: { index: number }) => {
    const episodeNum = index + 1;
    const isLocked = episodeNum > 4;
    const isActiveEp = episodeNum === (currentShow?.episodes || 1);

    return (
      <TouchableOpacity
        style={[
          styles.episodeItem,
          isActiveEp && styles.episodeItemActive,
          isLocked && styles.episodeItemLocked,
        ]}
      >
        {isActiveEp && <View style={styles.episodeActiveDot} />}
        <Text
          style={[
            styles.episodeNumber,
            isActiveEp && styles.episodeNumberActive,
            isLocked && styles.episodeNumberLocked,
          ]}
        >
          {episodeNum}
        </Text>
        {isLocked && <Lock size={10} color={COLORS.textMuted} />}
      </TouchableOpacity>
    );
  }, [currentShow?.episodes]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color={COLORS.white} />
        </TouchableOpacity>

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

      {/* Video Feed */}
      <FlatList
        ref={flatListRef}
        data={ALL_SHOWS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs}
        snapToInterval={height}
        decelerationRate="fast"
        bounces={false}
        initialScrollIndex={startIndex}
        getItemLayout={(_, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
      />

      {/* Episodes Modal */}
      <Modal
        visible={showEpisodesModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEpisodesModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>
                  {currentShow?.title}
                </Text>
                <Text style={styles.modalSubtitle}>
                  {currentShow?.totalEpisodes} Episodios • <Text style={styles.modalHighlight}>En emisión</Text>
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowEpisodesModal(false)}
                style={styles.modalCloseButton}
              >
                <X size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            {/* Episodes Grid */}
            <FlatList
              data={Array.from({ length: Math.max(10, currentShow?.totalEpisodes || 10) })}
              numColumns={5}
              contentContainerStyle={styles.episodesGrid}
              columnWrapperStyle={styles.episodesRow}
              renderItem={renderEpisodeItem}
              keyExtractor={(_, index) => index.toString()}
            />

            {/* CTA */}
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.unlockButton}>
                <Lock size={16} color={COLORS.black} />
                <Text style={styles.unlockButtonText}>
                  Desbloquear Todo por 200 Monedas
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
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
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  backButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.borderLight,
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
    alignSelf: 'center',
    marginTop: SPACING.xs,
  },
  moreButton: {
    padding: SPACING.sm,
  },
  actionsContainer: {
    position: 'absolute',
    right: SPACING.sm,
    bottom: 96,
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
    bottom: 24,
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
    color: COLORS.text,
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.overlayDark,
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: BORDER_RADIUS.xl + 4,
    borderTopRightRadius: BORDER_RADIUS.xl + 4,
    height: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  modalTitle: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZES.lg,
  },
  modalSubtitle: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
    marginTop: 2,
  },
  modalHighlight: {
    color: COLORS.primary,
  },
  modalCloseButton: {
    padding: SPACING.sm,
    backgroundColor: COLORS.border,
    borderRadius: BORDER_RADIUS.full,
  },
  episodesGrid: {
    padding: SPACING.lg,
  },
  episodesRow: {
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  episodeItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cardLight,
  },
  episodeItemActive: {
    backgroundColor: COLORS.primary,
  },
  episodeItemLocked: {
    backgroundColor: 'rgba(30, 30, 30, 0.5)',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  episodeActiveDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    backgroundColor: COLORS.secondary,
    borderRadius: 4,
  },
  episodeNumber: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  episodeNumberActive: {
    color: COLORS.black,
  },
  episodeNumberLocked: {
    color: COLORS.textMuted,
  },
  modalFooter: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    backgroundColor: COLORS.card,
  },
  unlockButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md + 2,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  unlockButtonText: {
    color: COLORS.black,
    fontWeight: '900',
  },
});
