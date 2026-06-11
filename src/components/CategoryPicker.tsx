import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { CategoryId } from '@/types';
import { CATEGORIES, colors, radius, spacing } from '@/theme';

interface Props {
  selected: CategoryId;
  onSelect: (id: CategoryId) => void;
}

export const CategoryPicker: React.FC<Props> = ({ selected, onSelect }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.container}
  >
    {CATEGORIES.map((cat) => {
      const active = cat.id === selected;
      return (
        <Pressable
          key={cat.id}
          onPress={() => onSelect(cat.id)}
          style={[
            styles.chip,
            { borderColor: active ? cat.color : colors.border },
            active && { backgroundColor: cat.color + '33' },
          ]}
        >
          <Text style={styles.icon}>{cat.icon}</Text>
          <Text style={[styles.label, active && { color: colors.text }]}>
            {cat.label}
          </Text>
        </Pressable>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { gap: spacing.sm, paddingVertical: spacing.xs },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1.5,
    gap: spacing.xs,
  },
  icon: { fontSize: 16 },
  label: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
});
