import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';
import { GameState } from '../types';

interface GameOverCardProps {
  game: GameState;
  onNewGame: () => void;
  onViewStats: () => void;
}

export function GameOverCard({ game, onNewGame, onViewStats }: GameOverCardProps) {
  const winner = game.scoreA >= game.scoreB ? game.playerA : game.playerB;
  const duration = game.finishedAt
    ? Math.round((game.finishedAt - game.startedAt) / 60000)
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.trophy}>🏆</Text>
      <Text style={styles.title}>Game Over!</Text>
      <Text style={styles.winner}>{winner.name} Wins!</Text>

      <View style={styles.finalScore}>
        <View style={styles.scoreCol}>
          <View style={[styles.dot, { backgroundColor: game.playerA.bagColor }]} />
          <Text style={styles.playerName}>{game.playerA.name}</Text>
          <Text style={styles.score}>{game.scoreA}</Text>
        </View>
        <Text style={styles.dash}>—</Text>
        <View style={styles.scoreCol}>
          <View style={[styles.dot, { backgroundColor: game.playerB.bagColor }]} />
          <Text style={styles.playerName}>{game.playerB.name}</Text>
          <Text style={styles.score}>{game.scoreB}</Text>
        </View>
      </View>

      <Text style={styles.meta}>
        {game.currentRound} rounds • {duration} min
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.statsBtn} onPress={onViewStats}>
          <Text style={styles.statsBtnText}>View Stats</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.newGameBtn} onPress={onNewGame}>
          <Text style={styles.newGameBtnText}>New Game</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  trophy: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  winner: {
    fontSize: 32,
    color: colors.scoreGold,
    fontWeight: '800',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  finalScore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  scoreCol: {
    alignItems: 'center',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginBottom: spacing.xs,
  },
  playerName: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  score: {
    fontSize: 48,
    color: colors.text,
    fontWeight: '800',
  },
  dash: {
    fontSize: 28,
    color: colors.textMuted,
  },
  meta: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.xl,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statsBtn: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statsBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 16,
  },
  newGameBtn: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  newGameBtnText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 16,
  },
});
