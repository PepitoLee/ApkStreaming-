import React, { useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Settings,
  CheckCircle2,
  Gem,
  ChevronRight,
  Gift,
  CreditCard,
  Globe,
  HelpCircle,
} from 'lucide-react-native';
import { WalletCard } from '../../components/WalletCard';
import { useAppStore } from '../../store/useAppStore';
import { MENU_ITEMS } from '../../constants/data';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';

const iconMap: Record<string, React.ReactNode> = {
  gift: <Gift size={20} color={COLORS.primary} />,
  'credit-card': <CreditCard size={20} color={COLORS.textMuted} />,
  globe: <Globe size={20} color={COLORS.textMuted} />,
  'help-circle': <HelpCircle size={20} color={COLORS.textMuted} />,
  settings: <Settings size={20} color={COLORS.textMuted} />,
};

export default function ProfileScreen() {
  const { user, rechargeCoins } = useAppStore();

  const handleRecharge = useCallback(() => {
    Alert.alert(
      'Recargar Monedas',
      '¿Recargar 500 monedas por $4.99?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Confirmar', onPress: () => rechargeCoins(500) },
      ]
    );
  }, [rechargeCoins]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerContainer}>
          {/* Decorative Circle */}
          <View style={styles.decorativeCircle} />

          <View style={styles.profileRow}>
            {/* Avatar */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatarBorder}>
                <Image
                  source={{ uri: user.avatar }}
                  style={styles.avatarImage}
                />
              </View>
              <View style={styles.verifiedBadge}>
                <CheckCircle2 size={12} color={COLORS.black} />
              </View>
            </View>

            {/* Info */}
            <View style={styles.userInfo}>
              <Text style={styles.username}>
                {user.username}
              </Text>
              <Text style={styles.uid}>
                {user.uid}
              </Text>
            </View>

            {/* Settings Button */}
            <TouchableOpacity style={styles.settingsButton}>
              <Settings size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contentContainer}>
          {/* Wallet */}
          <WalletCard user={user} onRecharge={handleRecharge} />

          {/* VIP Banner */}
          <TouchableOpacity style={styles.vipBanner} activeOpacity={0.9}>
            <View style={styles.vipContent}>
              <View style={styles.vipIconContainer}>
                <Gem size={24} color={COLORS.white} />
              </View>
              <View style={styles.vipTextContainer}>
                <Text style={styles.vipTitle}>
                  VIP CLUB
                </Text>
                <Text style={styles.vipSubtitle}>
                  Acceso Ilimitado + 0 Anuncios
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.vipButton}>
              <Text style={styles.vipButtonText}>
                Abrir
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Menu List */}
          <View style={styles.menuContainer}>
            {MENU_ITEMS.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  idx < MENU_ITEMS.length - 1 && styles.menuItemBorder
                ]}
              >
                <View style={styles.menuItemLeft}>
                  {iconMap[item.icon]}
                  <Text style={styles.menuItemLabel}>
                    {item.label}
                  </Text>
                </View>

                <View style={styles.menuItemRight}>
                  {item.badge && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>
                        {item.badge}
                      </Text>
                    </View>
                  )}
                  <ChevronRight size={18} color={COLORS.textMuted} />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Version */}
          <Text style={styles.version}>
            v2.4.0 (Build 3902)
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  headerContainer: {
    backgroundColor: COLORS.card,
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeCircle: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 256,
    height: 256,
    backgroundColor: 'rgba(255, 215, 0, 0.05)',
    borderRadius: 128,
    transform: [{ translateY: -128 }, { translateX: 128 }],
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xl,
    marginTop: SPACING.sm,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.5)',
    padding: 4,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 36,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    padding: 4,
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: -0.5,
  },
  uid: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
  settingsButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: COLORS.borderLight,
  },
  contentContainer: {
    paddingHorizontal: SPACING.xl,
    marginTop: -SPACING.sm,
  },
  vipBanner: {
    backgroundColor: '#78350f',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  vipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: '#b45309',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vipTextContainer: {},
  vipTitle: {
    color: '#fef3c7',
    fontWeight: '900',
    fontSize: FONT_SIZES.xl,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  vipSubtitle: {
    color: 'rgba(254, 243, 199, 0.9)',
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
    marginTop: 2,
  },
  vipButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.full,
  },
  vipButtonText: {
    color: '#78350f',
    fontSize: FONT_SIZES.xs,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuContainer: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl + 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SPACING.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.xl,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  menuItemLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  badge: {
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(229, 9, 20, 0.2)',
  },
  badgeText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '700',
  },
  version: {
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
    paddingVertical: SPACING.lg,
    fontWeight: '500',
  },
});
