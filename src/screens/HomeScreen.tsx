import React, { useMemo } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useExpenses } from '@/context/ExpenseContext';
import { ExpenseItem } from '@/components/ExpenseItem';
import { SummaryCard } from '@/components/SummaryCard';
import { colors, spacing } from '@/theme';
import { monthKey } from '@/utils/format';

export const HomeScreen: React.FC = () => {
  const { expenses, deleteExpense } = useExpenses();

  const thisMonth = monthKey(new Date().toISOString());
  const monthExpenses = useMemo(
    () => expenses.filter((e) => monthKey(e.date) === thisMonth),
    [expenses, thisMonth]
  );
  const monthTotal = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const monthLabel = new Date().toLocaleDateString('en-US', { month: 'long' });

  const confirmDelete = (id: string) => {
    Alert.alert('Delete expense', 'Remove this transaction?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <SummaryCard
            total={monthTotal}
            count={monthExpenses.length}
            monthLabel={monthLabel}
          />
        }
        renderItem={({ item }) => (
          <ExpenseItem expense={item} onLongPress={confirmDelete} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🪙</Text>
            <Text style={styles.emptyTitle}>No expenses yet</Text>
            <Text style={styles.emptyText}>
              Tap the Add tab to record your first expense.
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md, paddingBottom: spacing.xl },
  empty: { alignItems: 'center', marginTop: spacing.xl * 2 },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.xl,
  },
});
