import React from 'react';
import {
  View,
  Text,
  Switch,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useStore } from '../store/useStore';
import { colors, spacing } from '../theme';

const TARGET_SCORES = [11, 15, 21, 25];
const CALLOUT_OPTIONS: { value: 'every_throw' | 'end_of_round' | 'silent'; label: string }[] = [
  { value: 'every_throw', label: 'Every Throw' },
  { value: 'end_of_round', label: 'End of Round' },
  { value: 'silent', label: 'Silent' },
];

export function SettingsScreen() {
  const { settings, updateSettings } = useStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Game Rules */}
      <Text style={styles.sectionTitle}>Game Rules</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Target Score</Text>
        <View style={styles.optionRow}>
          {TARGET_SCORES.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.optionBtn,
                settings.targetScore === s && styles.optionBtnActive,
              ]}
              onPress={() => updateSettings({ targetScore: s })}
            >
              <Text
                style={[
                  styles.optionText,
                  settings.targetScore === s && styles.optionTextActive,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchLabel}>Bust Rule</Text>
            <Text style={styles.switchDesc}>
              Go back to previous score if you exceed target
            </Text>
          </View>
          <Switch
            value={settings.bustRule}
            onValueChange={(v) => updateSettings({ bustRule: v })}
            trackColor={{ false: colors.surfaceLight, true: colors.primary + '60' }}
            thumbColor={settings.bustRule ? colors.primary : colors.textMuted}
          />
        </View>
      </View>

      {/* Voice */}
      <Text style={styles.sectionTitle}>Voice Callouts</Text>
      <View style={styles.card}>
        {CALLOUT_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[
              styles.radioRow,
              settings.voiceCallouts === opt.value && styles.radioRowActive,
            ]}
            onPress={() => updateSettings({ voiceCallouts: opt.value })}
          >
            <View
              style={[
                styles.radio,
                settings.voiceCallouts === opt.value && styles.radioActive,
              ]}
            >
              {settings.voiceCallouts === opt.value && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioText}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* UI Preferences */}
      <Text style={styles.sectionTitle}>Preferences</Text>
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchLabel}>Haptic Feedback</Text>
            <Text style={styles.switchDesc}>Vibrate on score events</Text>
          </View>
          <Switch
            value={settings.hapticEnabled}
            onValueChange={(v) => updateSettings({ hapticEnabled: v })}
            trackColor={{ false: colors.surfaceLight, true: colors.primary + '60' }}
            thumbColor={settings.hapticEnabled ? colors.primary : colors.textMuted}
          />
        </View>

        <View style={[styles.switchRow, { borderBottomWidth: 0 }]}>
          <View>
            <Text style={styles.switchLabel}>Show Confidence</Text>
            <Text style={styles.switchDesc}>
              Display detection confidence % (debug)
            </Text>
          </View>
          <Switch
            value={settings.showConfidence}
            onValueChange={(v) => updateSettings({ showConfidence: v })}
            trackColor={{ false: colors.surfaceLight, true: colors.primary + '60' }}
            thumbColor={settings.showConfidence ? colors.primary : colors.textMuted}
          />
        </View>
      </View>

      {/* Camera */}
      <Text style={styles.sectionTitle}>Camera Position</Text>
      <View style={styles.card}>
        {(['behind', 'above', 'side'] as const).map((pos) => (
          <TouchableOpacity
            key={pos}
            style={[
              styles.radioRow,
              settings.cameraPosition === pos && styles.radioRowActive,
            ]}
            onPress={() => updateSettings({ cameraPosition: pos })}
          >
            <View
              style={[
                styles.radio,
                settings.cameraPosition === pos && styles.radioActive,
              ]}
            >
              {settings.cameraPosition === pos && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioText}>
              {pos === 'behind' ? 'Behind Board' : pos === 'above' ? 'Above Board' : 'Side View'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* About */}
      <Text style={styles.sectionTitle}>About</Text>
      <View style={styles.card}>
        <Text style={styles.aboutText}>Cornhole Scorer v1.0.0</Text>
        <Text style={styles.aboutSub}>Powered by Chuck Intelligence</Text>
      </View>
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
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: 10,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionBtnActive: {
    backgroundColor: colors.primary + '20',
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  optionTextActive: {
    color: colors.primary,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border + '30',
  },
  switchLabel: {
    fontSize: 16,
    color: colors.text,
  },
  switchDesc: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
    maxWidth: 240,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border + '20',
  },
  radioRowActive: {
    // subtle highlight
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioActive: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  radioText: {
    fontSize: 16,
    color: colors.text,
  },
  aboutText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  aboutSub: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
});
