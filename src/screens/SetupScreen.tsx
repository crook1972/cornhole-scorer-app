import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { ColorPicker } from '../components/ColorPicker';
import { colors, spacing } from '../theme';
import { PlayerConfig } from '../types';

export function SetupScreen() {
  const navigation = useNavigation<any>();
  const { startNewGame, settings } = useStore();

  const [playerAName, setPlayerAName] = useState('Player 1');
  const [playerAColor, setPlayerAColor] = useState('#EF4444');
  const [playerAColorName, setPlayerAColorName] = useState('Red');
  
  const [playerBName, setPlayerBName] = useState('Player 2');
  const [playerBColor, setPlayerBColor] = useState('#3B82F6');
  const [playerBColorName, setPlayerBColorName] = useState('Blue');

  const handleStart = () => {
    if (!playerAName.trim() || !playerBName.trim()) {
      Alert.alert('Names Required', 'Both players need a name');
      return;
    }
    if (playerAColor === playerBColor) {
      Alert.alert('Different Colors', 'Players need different bag colors for scoring');
      return;
    }

    const playerA: PlayerConfig = {
      name: playerAName.trim(),
      bagColor: playerAColor,
      bagColorName: playerAColorName,
    };
    const playerB: PlayerConfig = {
      name: playerBName.trim(),
      bagColor: playerBColor,
      bagColorName: playerBColorName,
    };

    startNewGame(playerA, playerB);
    navigation.navigate('Game');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>New Game</Text>
      <Text style={styles.subtitle}>Set up your players and bag colors</Text>

      {/* Player A */}
      <View style={styles.playerCard}>
        <View style={[styles.playerHeader, { borderLeftColor: playerAColor }]}>
          <Text style={styles.playerLabel}>Player 1</Text>
        </View>
        <TextInput
          style={styles.input}
          value={playerAName}
          onChangeText={setPlayerAName}
          placeholder="Player name"
          placeholderTextColor={colors.textMuted}
          maxLength={20}
        />
        <ColorPicker
          selectedColor={playerAColor}
          onSelect={(c, n) => { setPlayerAColor(c); setPlayerAColorName(n); }}
          label="Bag Color"
        />
      </View>

      {/* Player B */}
      <View style={styles.playerCard}>
        <View style={[styles.playerHeader, { borderLeftColor: playerBColor }]}>
          <Text style={styles.playerLabel}>Player 2</Text>
        </View>
        <TextInput
          style={styles.input}
          value={playerBName}
          onChangeText={setPlayerBName}
          placeholder="Player name"
          placeholderTextColor={colors.textMuted}
          maxLength={20}
        />
        <ColorPicker
          selectedColor={playerBColor}
          onSelect={(c, n) => { setPlayerBColor(c); setPlayerBColorName(n); }}
          label="Bag Color"
        />
      </View>

      {/* Game settings summary */}
      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Game Rules</Text>
        <View style={styles.settingsRow}>
          <Text style={styles.settingsLabel}>Target Score</Text>
          <Text style={styles.settingsValue}>{settings.targetScore}</Text>
        </View>
        <View style={styles.settingsRow}>
          <Text style={styles.settingsLabel}>Bust Rule</Text>
          <Text style={styles.settingsValue}>{settings.bustRule ? 'On' : 'Off'}</Text>
        </View>
        <View style={styles.settingsRow}>
          <Text style={styles.settingsLabel}>Voice Callouts</Text>
          <Text style={styles.settingsValue}>
            {settings.voiceCallouts === 'every_throw' ? 'Every Throw' :
             settings.voiceCallouts === 'end_of_round' ? 'End of Round' : 'Silent'}
          </Text>
        </View>
      </View>

      {/* Start button */}
      <TouchableOpacity style={styles.startButton} onPress={handleStart} activeOpacity={0.8}>
        <Text style={styles.startEmoji}>🎯</Text>
        <Text style={styles.startText}>Start Game</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  playerCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  playerHeader: {
    borderLeftWidth: 4,
    paddingLeft: spacing.sm,
    marginBottom: spacing.md,
  },
  playerLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.surfaceLight,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    color: colors.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs + 2,
  },
  settingsLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  settingsValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  startButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  startEmoji: {
    fontSize: 24,
  },
  startText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
});
