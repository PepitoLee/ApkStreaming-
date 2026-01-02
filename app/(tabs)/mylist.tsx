import React, { useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import { VideoCard } from '../../components/VideoCard';
import { useAppStore } from '../../store/useAppStore';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';
import { Show } from '../../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 3;

export default function MyListScreen() {
  const router = useRouter();
  const { myList, setSelectedVideo } = useAppStore();

  const handleVideoPress = useCallback((show: Show) => {
    setSelectedVideo(show);
    router.push(`/shorts/${show.id}`);
  }, [router, setSelectedVideo]);

  const renderVideoCard = useCallback(({ item }: { item: Show }) => (
    <View style={{ width: CARD_WIDTH }}>
      <VideoCard show={item} onPress={handleVideoPress} />
    </View>
  ), [handleVideoPress]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Mi Lista ({myList.length})
        </Text>
      </View>

      {myList.length === 0 ? (
        /* Empty State */
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Trash2 size={24} color={COLORS.textMuted} />
          </View>
          <Text style={styles.emptyText}>
            Tu lista está vacía. Dale like a los videos para guardarlos aquí.
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)')}
            style={styles.exploreButton}
          >
            <Text style={styles.exploreText}>Explorar Contenido</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Grid */
        <FlatList
          data={myList}
          renderItem={renderVideoCard}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.white,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  emptyText: {
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  exploreButton: {
    marginTop: SPACING.xl,
  },
  exploreText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: FONT_SIZES.sm,
  },
  gridContent: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  gridRow: {
    gap: SPACING.sm,
  },
});
