import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, scoreboard as sb } from '../theme';
import { GameState } from '../types';

interface ScoreboardProps {
  game: GameState;
  compact?: boolean;
}

export function Scoreboard({ game, compact }: ScoreboardProps) {
  const flashA = useRef(new Animated.Value(0)).current;
  const flashB = useRef(new Animated.Value(0)).current;
  const prevScoreA = useRef(game.scoreA);
  const prevScoreB = useRef(game.scoreB);

  useEffect(() => {
    if (game.scoreA !== prevScoreA.current) {
      Animated.sequence([
        Animated.timing(flashA, { toValue: 1, duration: 150, useNativeDriver: false }),
        Animated.timing(flashA, { toValue: 0, duration: 400, useNativeDriver: false }),
      ]).start();
      prevScoreA.current = game.scoreA;
    }
  }, [game.scoreA]);

  useEffect(() => {
    if (game.scoreB !== prevScoreB.current) {
      Animated.sequence([
        Animated.timing(flashB, { toValue: 1, duration: 150, useNativeDriver: false }),
        Animated.timing(flashB, { toValue: 0, duration: 400, useNativeDriver: false }),
      ]).start();
      prevScoreB.current = game.scoreB;
    }
  }, [game.scoreB]);

  const bgA = flashA.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', game.playerA.bagColor + '30'],
  });

  const bgB = flashB.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', game.playerB.bagColor + '30'],
  });

  const scoreFontSize = compact ? 40 : sb.fontSize.score;
  const nameFontSize = compact ? 14 : sb.fontSize.playerName;

  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      {/* Player A */}
      <Animated.View style={[styles.playerSide, { backgroundColor: bgA }]}>
        <View style={[styles.colorDot, { backgroundColor: game.playerA.bagColor }]} />
        <Text style={[styles.playerName, { fontSize: nameFontSize }]} numberOfLines={1}>
          {game.playerA.name}
        </Text>
        <Text style={[styles.score, { fontSize: scoreFontSize }]}>
          {game.scoreA}
        </Text>
      </Animated.View>

      {/* Center divider */}
      <View style={styles.center}>
        <Text style={styles.vs}>vs</Text>
        <Text style={styles.roundInfo}>
          R{game.currentRound}
        </Text>
        {!compact && (
          <Text style={styles.targetInfo}>
            First to {game.targetScore}
          </Text>
        )}
      </View>

      {/* Player B */}
      <Animated.View style={[styles.playerSide, { backgroundColor: bgB }]}>
        <View style={[styles.colorDot, { backgroundColor: game.playerB.bagColor }]} />
        <Text style={[styles.playerName, { fontSize: nameFontSize }]} numberOfLines={1}>
          {game.playerB.name}
        </Text>
        <Text style={[styles.score, { fontSize: scoreFontSize }]}>
          {game.scoreB}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  containerCompact: {
    paddingVertical: spacing.sm,
  },
  playerSide: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: 16,
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginBottom: spacing.xs,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  playerName: {
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  score: {
    color: colors.text,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  center: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  vs: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '600',
  },
  roundInfo: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  targetInfo: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
});
