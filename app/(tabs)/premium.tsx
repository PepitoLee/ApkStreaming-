import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Lock } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';

export default function PremiumScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#78350f', '#000000', '#000000']}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.6 }}
      >
        {/* Crown Icon */}
        <View style={styles.crownContainer}>
          <Text style={styles.crownEmoji}>👑</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>TITAN VIP</Text>

        {/* Description */}
        <Text style={styles.description}>
          Desbloquea todas las series, elimina anuncios y obtén monedas diarias.
        </Text>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Lock size={16} color={COLORS.primary} />
            </View>
            <Text style={styles.featureText}>
              Acceso ilimitado a todo el contenido
            </Text>
          </View>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Text>🎁</Text>
            </View>
            <Text style={styles.featureText}>
              100 monedas gratis cada día
            </Text>
          </View>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Text>🚫</Text>
            </View>
            <Text style={styles.featureText}>
              Sin anuncios molestos
            </Text>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.9}>
          <Text style={styles.ctaButtonText}>Iniciar Prueba Gratis</Text>
        </TouchableOpacity>

        {/* Skip */}
        <TouchableOpacity
          onPress={() => router.push('/(tabs)')}
          style={styles.skipButton}
        >
          <Text style={styles.skipText}>NO, GRACIAS</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxxl,
  },
  crownContainer: {
    width: 96,
    height: 96,
    borderRadius: BORDER_RADIUS.xl + 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    transform: [{ rotate: '3deg' }],
    backgroundColor: COLORS.primary,
  },
  crownEmoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.primary,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  description: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.xxxl,
    fontWeight: '300',
    fontSize: FONT_SIZES.lg,
    lineHeight: 26,
    textAlign: 'center',
  },
  featuresContainer: {
    width: '100%',
    marginBottom: SPACING.xxxl,
    gap: SPACING.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.border,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  featureIcon: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255,215,0,0.2)',
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    color: COLORS.white,
    fontWeight: '500',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
  },
  ctaButtonText: {
    color: COLORS.black,
    fontWeight: '900',
    fontSize: FONT_SIZES.lg,
    textAlign: 'center',
  },
  skipButton: {
    marginTop: SPACING.xxxl,
    padding: SPACING.sm,
  },
  skipText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
