import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme';
import { ThrowResult, PlayerConfig } from '../types';

interface ThrowLogProps {
  throws: ThrowResult[];
  playerA: PlayerConfig;
  playerB: PlayerConfig;
  onEdit?: (throwId: string) => void;
}

const stateEmoji = {
  in_hole: '🕳️',
  on_board: '🎯',
  off_board: '❌',
};

const stateLabel = {
  in_hole: 'Hole (+3)',
  on_board: 'Board (+1)',
  off_board: 'Off (0)',
};

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function ThrowLog({ throws, playerA, playerB, onEdit }: ThrowLogProps) {
  const reversed = [...throws].reverse();

  return (
    <FlatList
      data={reversed}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const player = item.playerId === 'A' ? playerA : playerB;
        return (
          <TouchableOpacity
            style={styles.row}
            onPress={() => onEdit?.(item.id)}
            activeOpacity={onEdit ? 0.7 : 1}
          >
            <View style={[styles.playerDot, { backgroundColor: player.bagColor }]} />
            <View style={styles.info}>
              <Text style={styles.playerName}>{player.name}</Text>
              <Text style={styles.time}>{formatTime(item.timestamp)}</Text>
            </View>
            <View style={styles.result}>
              <Text style={styles.emoji}>{stateEmoji[item.bagState]}</Text>
              <Text style={styles.label}>{stateLabel[item.bagState]}</Text>
            </View>
          </TouchableOpacity>
        );
      }}
      style={styles.list}
      ListEmptyComponent={
        <Text style={styles.empty}>No throws yet — start playing!</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border + '20',
  },
  playerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.sm,
  },
  info: {
    flex: 1,
  },
  playerName: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  time: {
    fontSize: 11,
    color: colors.textMuted,
  },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  emoji: {
    fontSize: 18,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 14,
    paddingVertical: spacing.xl,
  },
});
