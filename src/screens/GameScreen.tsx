import React, { useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { Scoreboard } from '../components/Scoreboard';
import { ThrowButton } from '../components/ThrowButton';
import { ThrowLog } from '../components/ThrowLog';
import { GameOverCard } from '../components/GameOverCard';
import { colors, spacing } from '../theme';
import { BagState } from '../types';

export function GameScreen() {
  const navigation = useNavigation<any>();
  const { game, recordThrow, undoLastThrow, pauseGame, resumeGame, endGame, settings } = useStore();

  const handleRecord = useCallback((playerId: 'A' | 'B', state: BagState) => {
    if (settings.hapticEnabled) {
      if (state === 'in_hole') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (state === 'on_board') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
    recordThrow(playerId, state, 1.0); // Manual entry = full confidence
  }, [recordThrow, settings.hapticEnabled]);

  const handleUndo = useCallback(() => {
    Alert.alert('Undo Last Throw?', 'This will remove the most recent throw.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Undo', style: 'destructive', onPress: undoLastThrow },
    ]);
  }, [undoLastThrow]);

  const handleEndGame = useCallback(() => {
    Alert.alert('End Game?', 'This will end the current game and save results.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'End Game', style: 'destructive', onPress: endGame },
    ]);
  }, [endGame]);

  if (!game) {
    return (
      <View style={styles.container}>
        <Text style={styles.noGame}>No active game. Start a new one!</Text>
      </View>
    );
  }

  if (game.status === 'finished') {
    return (
      <View style={styles.container}>
        <GameOverCard
          game={game}
          onNewGame={() => navigation.navigate('Setup')}
          onViewStats={() => navigation.navigate('History')}
        />
      </View>
    );
  }

  const currentRound = game.rounds[game.rounds.length - 1];
  const allThrows = game.rounds.flatMap((r) => r.throws);
  const isActive = game.status === 'active';

  return (
    <View style={styles.container}>
      {/* Scoreboard */}
      <Scoreboard game={game} />

      {/* Throw buttons */}
      <View style={styles.throwSection}>
        <ThrowButton
          playerName={game.playerA.name}
          playerColor={game.playerA.bagColor}
          playerId="A"
          onRecord={handleRecord}
          disabled={!isActive}
        />
        <ThrowButton
          playerName={game.playerB.name}
          playerColor={game.playerB.bagColor}
          playerId="B"
          onRecord={handleRecord}
          disabled={!isActive}
        />
      </View>

      {/* Throw log */}
      <View style={styles.logSection}>
        <View style={styles.logHeader}>
          <Text style={styles.logTitle}>Throw Log</Text>
          <Text style={styles.logCount}>{allThrows.length} throws</Text>
        </View>
        <ThrowLog
          throws={allThrows}
          playerA={game.playerA}
          playerB={game.playerB}
        />
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlBtn} onPress={handleUndo}>
          <Text style={styles.controlText}>↩️ Undo</Text>
        </TouchableOpacity>

        {game.status === 'paused' ? (
          <TouchableOpacity
            style={[styles.controlBtn, styles.resumeBtn]}
            onPress={resumeGame}
          >
            <Text style={styles.controlText}>▶️ Resume</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.controlBtn, styles.pauseBtn]}
            onPress={pauseGame}
          >
            <Text style={styles.controlText}>⏸️ Pause</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.controlBtn, styles.endBtn]}
          onPress={handleEndGame}
        >
          <Text style={styles.controlText}>🏁 End</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  noGame: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: 'center',
    paddingTop: spacing.xxl,
  },
  throwSection: {
    paddingHorizontal: spacing.md,
  },
  logSection: {
    flex: 1,
    marginTop: spacing.sm,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  logTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  logCount: {
    fontSize: 12,
    color: colors.textMuted,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  controlBtn: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: 10,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pauseBtn: {
    borderColor: colors.warning + '40',
    backgroundColor: colors.warning + '10',
  },
  resumeBtn: {
    borderColor: colors.accent + '40',
    backgroundColor: colors.accent + '10',
  },
  endBtn: {
    borderColor: colors.danger + '40',
    backgroundColor: colors.danger + '10',
  },
  controlText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
});
