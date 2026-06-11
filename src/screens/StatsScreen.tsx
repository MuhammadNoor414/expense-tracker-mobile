import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useExpenses } from '@/context/ExpenseContext';
import { CategoryTotal } from '@/types';
import { CATEGORIES, colors, radius, spacing } from '@/theme';
import { formatCurrency } from '@/utils/format';

export const StatsScreen: React.FC = () => {
  const { expenses, totalSpent } = useExpenses();

  const breakdown = useMemo<CategoryTotal[]>(() => {
    return CATEGORIES.map((category) => {
      const total = expenses
        .filter((e) => e.category === category.id)
        .reduce((sum, e) => sum + e.amount, 0);
      return {
        category,
        total,
        percentage: totalSpent > 0 ? (total / totalSpent) * 100 : 0,
      };
    })
      .filter((c) => c.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [expenses, totalSpent]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>All-time total</Text>
      <Text style={styles.total}>{formatCurrency(totalSpent)}</Text>

      <Text style={styles.section}>By category</Text>
      {breakdown.length === 0 ? (
        <Text style={styles.empty}>No data to show yet.</Text>
      ) : (
        breakdown.map(({ category, total, percentage }) => (
          <View key={category.id} style={styles.row}>
            <View style={styles.rowHeader}>
              <Text style={styles.catLabel}>
                {category.icon} {category.label}
              </Text>
              <Text style={styles.catTotal}>{formatCurrency(total)}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { width: `${percentage}%`, backgroundColor: category.color },
                ]}
              />
            </View>
            <Text style={styles.percent}>{percentage.toFixed(0)}%</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  heading: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  total: {
    color: colors.text,
    fontSize: 40,
    fontWeight: '800',
    marginBottom: spacing.lg,
  },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  empty: { color: colors.textMuted, fontSize: 14 },
  row: { marginBottom: spacing.md },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  catLabel: { color: colors.text, fontSize: 15, fontWeight: '600' },
  catTotal: { color: colors.text, fontSize: 15, fontWeight: '700' },
  barTrack: {
    height: 10,
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: radius.full },
  percent: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
    alignSelf: 'flex-end',
  },
});
