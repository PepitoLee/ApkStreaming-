import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Flame, PlayCircle } from 'lucide-react-native';
import { Show } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../constants/theme';

interface RankingRowProps {
  show: Show;
  index: number;
  onPress: (show: Show) => void;
}

export const RankingRow: React.FC<RankingRowProps> = ({ show, index, onPress }) => {
  const rank = index + 1;
  const isTop3 = rank <= 3;

  const getRankColor = (r: number) => {
    switch (r) {
      case 1:
        return '#EF4444'; // red
      case 2:
        return '#F97316'; // orange
      case 3:
        return '#EAB308'; // yellow
      default:
        return 'transparent';
    }
  };

  return (
    <TouchableOpacity
      onPress={() => onPress(show)}
      style={styles.container}
      activeOpacity={0.7}
    >
      {/* Rank Number */}
      <View style={styles.rankContainer}>
        {isTop3 ? (
          <View style={[styles.rankBadge, { backgroundColor: getRankColor(rank) }]}>
            <Text style={styles.rankTextBadge}>{rank}</Text>
          </View>
        ) : (
          <Text style={styles.rankText}>{rank}</Text>
        )}
      </View>

      {/* Thumbnail */}
      <View style={styles.contentContainer}>
        <View style={styles.thumbnailContainer}>
          <Image
            source={{ uri: show.thumbnail }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          {/* Play Icon Overlay */}
          <View style={styles.playOverlay}>
            <PlayCircle color={COLORS.white} size={20} opacity={0.8} />
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {show.title}
          </Text>
          <View style={styles.tagsContainer}>
            {show.tags.slice(0, 2).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
          <View style={styles.viewsContainer}>
            <Flame size={12} color={COLORS.secondary} fill={COLORS.secondary} />
            <Text style={styles.viewsText}>{show.views}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankTextBadge: {
    color: COLORS.white,
    fontWeight: '900',
    fontSize: FONT_SIZES.lg,
    fontStyle: 'italic',
  },
  rankText: {
    color: COLORS.textMuted,
    fontWeight: '900',
    fontSize: FONT_SIZES.xl,
    fontStyle: 'italic',
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: SPACING.md,
    marginLeft: SPACING.sm,
  },
  thumbnailContainer: {
    width: 64,
    height: 96,
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlayLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 6,
    paddingRight: SPACING.sm,
  },
  title: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: FONT_SIZES.sm,
    lineHeight: 18,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  tag: {
    backgroundColor: COLORS.border,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
  viewsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginTop: 2,
  },
  viewsText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.secondary,
  },
});
