import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Play } from 'lucide-react-native';
import { Show } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../constants/theme';

interface VideoCardProps {
  show: Show;
  onPress: (show: Show) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ show, onPress }) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(show)}
      style={styles.container}
      activeOpacity={0.85}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: show.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Badges */}
        {show.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.badgeText}>NUEVO</Text>
          </View>
        )}
        {show.isDubbed && !show.isNew && (
          <View style={styles.dubbedBadge}>
            <Text style={styles.badgeText}>DOBLADO</Text>
          </View>
        )}

        {/* Episode Badge */}
        <View style={styles.episodeBadge}>
          <Text style={styles.episodeText}>Ep. {show.episodes}</Text>
        </View>

        {/* Gradient Overlay */}
        <View style={styles.overlay} />

        {/* Play Button Overlay */}
        <View style={styles.playButtonContainer}>
          <View style={styles.playButton}>
            <Play fill={COLORS.white} color={COLORS.white} size={20} />
          </View>
        </View>
      </View>

      {/* Title & Views */}
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {show.title}
        </Text>
        <Text style={styles.views}>{show.views} vistas</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: SPACING.xs,
  },
  imageContainer: {
    aspectRatio: 2 / 3,
    width: '100%',
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  newBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderBottomRightRadius: BORDER_RADIUS.sm,
  },
  dubbedBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#9333EA',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderBottomRightRadius: BORDER_RADIUS.sm,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  episodeBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.overlay,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  episodeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.white,
    fontWeight: '600',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlayLight,
  },
  playButtonContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  infoContainer: {
    paddingHorizontal: SPACING.xs,
    marginTop: SPACING.sm,
  },
  title: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    lineHeight: 18,
  },
  views: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
});
