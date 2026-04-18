import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { colors as themeColors, spacing } from '../theme';

interface ColorPickerProps {
  selectedColor: string;
  onSelect: (color: string, name: string) => void;
  label: string;
}

const BAG_COLORS = [
  { color: '#EF4444', name: 'Red' },
  { color: '#3B82F6', name: 'Blue' },
  { color: '#22C55E', name: 'Green' },
  { color: '#F59E0B', name: 'Yellow' },
  { color: '#8B5CF6', name: 'Purple' },
  { color: '#EC4899', name: 'Pink' },
  { color: '#F97316', name: 'Orange' },
  { color: '#14B8A6', name: 'Teal' },
  { color: '#FFFFFF', name: 'White' },
  { color: '#1F2937', name: 'Black' },
  { color: '#92400E', name: 'Brown' },
  { color: '#6B7280', name: 'Gray' },
];

export function ColorPicker({ selectedColor, onSelect, label }: ColorPickerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.grid}>
        {BAG_COLORS.map((bc) => (
          <TouchableOpacity
            key={bc.color}
            style={[
              styles.swatch,
              { backgroundColor: bc.color },
              selectedColor === bc.color && styles.selected,
            ]}
            onPress={() => onSelect(bc.color, bc.name)}
            activeOpacity={0.7}
          >
            {selectedColor === bc.color && (
              <Text style={styles.check}>✓</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    color: themeColors.textSecondary,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: themeColors.primary,
    borderWidth: 3,
  },
  check: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
