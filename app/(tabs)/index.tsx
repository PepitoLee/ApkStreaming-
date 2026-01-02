import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Bell, Play, Heart } from 'lucide-react-native';
import { VideoCard } from '../../components/VideoCard';
import { RankingRow } from '../../components/RankingRow';
import {
  HERO_SHOW,
  FILTER_CHIPS,
  DISCOVERY_SHOWS,
  RANKING_SHOWS,
} from '../../constants/data';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';
import { Show, HomeTabType } from '../../types';
import { useAppStore } from '../../store/useAppStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 3;

// Tab data
const TABS: { id: HomeTabType; label: string }[] = [
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'Nueva Serie' },
  { id: 'categories', label: 'Categorías' },
  { id: 'rankings', label: 'Clasificaciones' },
];

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<HomeTabType>('popular');
  const [activeChip, setActiveChip] = useState('Todo');
  const { setSelectedVideo } = useAppStore();

  // Memoized handlers for better performance
  const handleVideoPress = useCallback((show: Show) => {
    setSelectedVideo(show);
    router.push(`/shorts/${show.id}`);
  }, [router, setSelectedVideo]);

  const handleTabPress = useCallback((tabId: HomeTabType) => {
    setActiveTab(tabId);
  }, []);

  const handleChipPress = useCallback((chip: string) => {
    setActiveChip(chip);
  }, []);

  // Render functions
  const renderVideoCard = useCallback(({ item }: { item: Show }) => (
    <View style={{ width: CARD_WIDTH }}>
      <VideoCard show={item} onPress={handleVideoPress} />
    </View>
  ), [handleVideoPress]);

  const renderTab = useCallback((tab: { id: HomeTabType; label: string }) => {
    const isActive = activeTab === tab.id;
    return (
      <TouchableOpacity
        key={tab.id}
        onPress={() => handleTabPress(tab.id)}
        style={styles.tab}
        activeOpacity={0.7}
      >
        <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
          {tab.label}
        </Text>
        {isActive && <View style={styles.tabIndicator} />}
      </TouchableOpacity>
    );
  }, [activeTab, handleTabPress]);

  const renderChip = useCallback((chip: string) => {
    const isActive = activeChip === chip;
    return (
      <TouchableOpacity
        key={chip}
        onPress={() => handleChipPress(chip)}
        style={[
          styles.chip,
          isActive ? styles.chipActive : styles.chipInactive,
        ]}
        activeOpacity={0.7}
      >
        <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
          {chip}
        </Text>
      </TouchableOpacity>
    );
  }, [activeChip, handleChipPress]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        {/* Search Bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Search size={16} color={COLORS.textMuted} />
            <TextInput
              placeholder="Buscar CEO, Venganza..."
              placeholderTextColor={COLORS.textMuted}
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
            <Bell size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {TABS.map(renderTab)}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'rankings' ? (
          /* Rankings View */
          <View style={styles.rankingsContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Semanal</Text>
              <Text style={styles.seeAllText}>Ver todo</Text>
            </View>
            {RANKING_SHOWS.map((show, idx) => (
              <RankingRow
                key={show.id}
                show={show}
                index={idx}
                onPress={handleVideoPress}
              />
            ))}
          </View>
        ) : (
          <>
            {/* Hero Banner */}
            <TouchableOpacity
              onPress={() => handleVideoPress(HERO_SHOW)}
              style={styles.heroBanner}
              activeOpacity={0.95}
            >
              <Image
                source={{ uri: HERO_SHOW.thumbnail }}
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={styles.heroOverlay} />
              <View style={styles.heroContent}>
                {/* Tags */}
                <View style={styles.tagsRow}>
                  {HERO_SHOW.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>

                {/* Title */}
                <Text style={styles.heroTitle}>{HERO_SHOW.title}</Text>

                {/* Stats */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Play size={14} color={COLORS.primary} fill={COLORS.primary} />
                    <Text style={styles.statText}>{HERO_SHOW.views} vistas</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Heart size={14} color={COLORS.secondary} fill={COLORS.secondary} />
                    <Text style={styles.statText}>{HERO_SHOW.likes}</Text>
                  </View>
                </View>

                {/* Buttons */}
                <View style={styles.buttonsRow}>
                  <TouchableOpacity style={styles.watchButton} activeOpacity={0.8}>
                    <Play size={18} color={COLORS.black} fill={COLORS.black} />
                    <Text style={styles.watchButtonText}>Ver Ahora</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.likeButton} activeOpacity={0.8}>
                    <Heart size={22} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>

            {/* Filter Chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContainer}
            >
              {FILTER_CHIPS.map(renderChip)}
            </ScrollView>

            {/* Recommended Grid */}
            <View style={styles.gridContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recomendado</Text>
              </View>

              <FlatList
                data={[...DISCOVERY_SHOWS, ...DISCOVERY_SHOWS]}
                renderItem={renderVideoCard}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                numColumns={3}
                scrollEnabled={false}
                columnWrapperStyle={styles.gridRow}
                contentContainerStyle={styles.gridContent}
              />
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderWidth: 1,
    borderColor: COLORS.cardLight,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    color: COLORS.text,
    fontSize: FONT_SIZES.sm,
  },
  bellButton: {
    padding: SPACING.sm + 2,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.full,
  },
  tabsContainer: {
    flexDirection: 'row',
  },
  tab: {
    marginRight: SPACING.xl + 4,
    paddingBottom: SPACING.md,
  },
  tabText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  tabTextActive: {
    color: COLORS.text,
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -10,
    width: 20,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },
  content: {
    flex: 1,
  },
  rankingsContainer: {
    padding: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.xs,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  heroBanner: {
    width: '100%',
    aspectRatio: 3 / 4,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.xl,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  tag: {
    backgroundColor: COLORS.borderLight,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm - 2,
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
  },
  tagText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
    lineHeight: 34,
    marginBottom: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  watchButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.md + 2,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  watchButtonText: {
    color: COLORS.black,
    fontWeight: '900',
    fontSize: FONT_SIZES.sm,
  },
  likeButton: {
    width: 56,
    backgroundColor: COLORS.borderLight,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
  },
  chipsContainer: {
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.sm,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.white,
  },
  chipInactive: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
  },
  chipText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  chipTextActive: {
    color: COLORS.black,
  },
  gridContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  gridRow: {
    gap: SPACING.sm,
  },
  gridContent: {
    gap: SPACING.lg,
  },
});
