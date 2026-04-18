import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { colors, spacing } from '../theme';

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const { game, history } = useStore();

  const hasActiveGame = game && (game.status === 'active' || game.status === 'paused');

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.logo}>🌽</Text>
        <Text style={styles.title}>Cornhole Scorer</Text>
        <Text style={styles.subtitle}>Auto-scoring powered by Chuck Intelligence</Text>
      </View>

      <View style={styles.actions}>
        {hasActiveGame ? (
          <TouchableOpacity
            style={[styles.mainButton, styles.resumeButton]}
            onPress={() => navigation.navigate('Game')}
            activeOpacity={0.8}
          >
            <Text style={styles.mainButtonEmoji}>▶️</Text>
            <Text style={styles.mainButtonText}>Resume Game</Text>
            <Text style={styles.mainButtonSub}>
              {game!.playerA.name} {game!.scoreA} — {game!.scoreB} {game!.playerB.name}
            </Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate('Setup')}
          activeOpacity={0.8}
        >
          <Text style={styles.mainButtonEmoji}>🎯</Text>
          <Text style={styles.mainButtonText}>New Game</Text>
          <Text style={styles.mainButtonSub}>Set up players and start scoring</Text>
        </TouchableOpacity>

        <View style={styles.secondaryRow}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('History')}
            activeOpacity={0.7}
          >
            <Text style={styles.secEmoji}>📊</Text>
            <Text style={styles.secText}>History</Text>
            <Text style={styles.secCount}>{history.length} games</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Settings')}
            activeOpacity={0.7}
          >
            <Text style={styles.secEmoji}>⚙️</Text>
            <Text style={styles.secText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.footer}>Chuck Intelligence • v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
  },
  hero: {
    alignItems: 'center',
    paddingTop: spacing.xxl + spacing.xl,
    paddingBottom: spacing.xl,
  },
  logo: {
    fontSize: 72,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  actions: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  mainButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  resumeButton: {
    backgroundColor: colors.accent,
  },
  mainButtonEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  mainButtonText: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  mainButtonSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: spacing.xs,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  secEmoji: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  secText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  secCount: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    paddingBottom: spacing.lg,
  },
});
