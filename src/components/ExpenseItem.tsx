import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Expense } from '@/types';
import { colors, radius, spacing, getCategory } from '@/theme';
import { formatCurrency, formatRelativeDate } from '@/utils/format';

interface Props {
  expense: Expense;
  onLongPress: (id: string) => void;
}

export const ExpenseItem: React.FC<Props> = ({ expense, onLongPress }) => {
  const category = getCategory(expense.category);

  return (
    <Pressable
      style={styles.row}
      onLongPress={() => onLongPress(expense.id)}
      android_ripple={{ color: colors.surfaceAlt }}
    >
      <View style={[styles.iconWrap, { backgroundColor: category.color + '33' }]}>
        <Text style={styles.icon}>{category.icon}</Text>
      </View>
      <View style={styles.middle}>
        <Text style={styles.title} numberOfLines={1}>
          {expense.title}
        </Text>
        <Text style={styles.subtitle}>
          {category.label} · {formatRelativeDate(expense.date)}
        </Text>
      </View>
      <Text style={styles.amount}>-{formatCurrency(expense.amount)}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 20 },
  middle: { flex: 1, marginLeft: spacing.md },
  title: { color: colors.text, fontSize: 15, fontWeight: '600' },
  subtitle: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  amount: { color: colors.danger, fontSize: 15, fontWeight: '700' },
});
