import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { formatCurrency } from '@/utils/format';

interface Props {
  total: number;
  count: number;
  monthLabel: string;
}

export const SummaryCard: React.FC<Props> = ({ total, count, monthLabel }) => (
  <View style={styles.card}>
    <Text style={styles.label}>{monthLabel} spending</Text>
    <Text style={styles.amount}>{formatCurrency(total)}</Text>
    <Text style={styles.meta}>
      {count} {count === 1 ? 'transaction' : 'transactions'}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    color: '#e0e7ff',
    fontSize: 14,
    fontWeight: '500',
  },
  amount: {
    color: colors.text,
    fontSize: 38,
    fontWeight: '800',
    marginVertical: spacing.xs,
  },
  meta: {
    color: '#c7d2fe',
    fontSize: 13,
  },
});
