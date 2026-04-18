import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';
import { BagState } from '../types';

interface ThrowButtonProps {
  playerName: string;
  playerColor: string;
  playerId: 'A' | 'B';
  onRecord: (playerId: 'A' | 'B', state: BagState) => void;
  disabled?: boolean;
}

export function ThrowButton({ playerName, playerColor, playerId, onRecord, disabled }: ThrowButtonProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.dot, { backgroundColor: playerColor }]} />
        <Text style={styles.name}>{playerName}</Text>
      </View>
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.btn, styles.holeBtn]}
          onPress={() => onRecord(playerId, 'in_hole')}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text style={styles.btnEmoji}>🕳️</Text>
          <Text style={[styles.btnLabel, { color: colors.holeIn }]}>Hole</Text>
          <Text style={styles.btnPoints}>+3</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.boardBtn]}
          onPress={() => onRecord(playerId, 'on_board')}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text style={styles.btnEmoji}>🎯</Text>
          <Text style={[styles.btnLabel, { color: colors.onBoard }]}>Board</Text>
          <Text style={styles.btnPoints}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.offBtn]}
          onPress={() => onRecord(playerId, 'off_board')}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Text style={styles.btnEmoji}>❌</Text>
          <Text style={[styles.btnLabel, { color: colors.offBoard }]}>Off</Text>
          <Text style={styles.btnPoints}>+0</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: 14,
    borderWidth: 1,
  },
  holeBtn: {
    backgroundColor: colors.holeIn + '10',
    borderColor: colors.holeIn + '30',
  },
  boardBtn: {
    backgroundColor: colors.onBoard + '10',
    borderColor: colors.onBoard + '30',
  },
  offBtn: {
    backgroundColor: colors.offBoard + '10',
    borderColor: colors.offBoard + '30',
  },
  btnEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  btnLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  btnPoints: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
});
