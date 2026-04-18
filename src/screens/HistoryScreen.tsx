import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useStore } from '../store/useStore';
import { colors, spacing } from '../theme';
import { GameHistory } from '../types';

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDuration(ms: number): string {
  const min = Math.round(ms / 60000);
  return min < 1 ? '<1 min' : `${min} min`;
}

function GameCard({ game }: { game: GameHistory }) {
  const winnerName = game.winner === 'A' ? game.playerA.name : game.playerB.name;
  const totalThrows = game.throwResults.length;
  const holesIn = game.throwResults.filter((t) => t.bagState === 'in_hole').length;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.date}>{formatDate(game.date)}</Text>
        <Text style={styles.duration}>{formatDuration(game.duration)}</Text>
      </View>

      <View style={styles.scoreLine}>
        <View style={styles.playerScore}>
          <View style={[styles.dot, { backgroundColor: game.playerA.bagColor }]} />
          <Text style={[styles.playerName, game.winner === 'A' && styles.winnerName]}>
            {game.playerA.name}
          </Text>
          <Text style={[styles.finalScore, game.winner === 'A' && styles.winnerScore]}>
            {game.finalScoreA}
          </Text>
        </View>
        <Text style={styles.vs}>—</Text>
        <View style={styles.playerScore}>
          <Text style={[styles.finalScore, game.winner === 'B' && styles.winnerScore]}>
            {game.finalScoreB}
          </Text>
          <Text style={[styles.playerName, game.winner === 'B' && styles.winnerName]}>
            {game.playerB.name}
          </Text>
          <View style={[styles.dot, { backgroundColor: game.playerB.bagColor }]} />
        </View>
      </View>

      <View style={styles.meta}>
        <Text style={styles.metaText}>🏆 {winnerName}</Text>
        <Text style={styles.metaText}>{game.rounds} rounds</Text>
        <Text style={styles.metaText}>{totalThrows} throws</Text>
        <Text style={styles.metaText}>🕳️ {holesIn}</Text>
      </View>
    </View>
  );
}

export function HistoryScreen() {
  const { history, loadData } = useStore();

  useEffect(() => {
    loadData();
  }, []);

  const sorted = [...history].sort((a, b) => b.date - a.date);

  return (
    <View style={styles.container}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <GameCard game={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyTitle}>No games yet</Text>
            <Text style={styles.emptySubtitle}>Play a game to see your history</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.md,
    flexGrow: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  date: {
    fontSize: 13,
    color: colors.textMuted,
  },
  duration: {
    fontSize: 13,
    color: colors.textMuted,
  },
  scoreLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  playerScore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  playerName: {
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  winnerName: {
    color: colors.scoreGold,
    fontWeight: '700',
  },
  finalScore: {
    fontSize: 28,
    color: colors.text,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  winnerScore: {
    color: colors.scoreGold,
  },
  vs: {
    fontSize: 18,
    color: colors.textMuted,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border + '30',
  },
  metaText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 120,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
