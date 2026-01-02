import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../constants/theme';
import { UserProfile } from '../types';

interface WalletCardProps {
  user: UserProfile;
  onRecharge?: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({ user, onRecharge }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mi Billetera</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.coins}</Text>
            <Text style={styles.statLabel}>Monedas</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.bonuses}</Text>
            <Text style={styles.statLabel}>Bonos</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onRecharge}
          style={styles.rechargeButton}
          activeOpacity={0.9}
        >
          <Text style={styles.rechargeButtonText}>Recargar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.cardLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  headerTitle: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: FONT_SIZES.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: SPACING.xxxl,
  },
  statItem: {},
  statValue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.white,
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  rechargeButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  rechargeButtonText: {
    color: COLORS.black,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});
