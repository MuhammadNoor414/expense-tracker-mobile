import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CategoryId } from '@/types';
import { useExpenses } from '@/context/ExpenseContext';
import { Button } from '@/components/Button';
import { CategoryPicker } from '@/components/CategoryPicker';
import { colors, radius, spacing } from '@/theme';

export const AddExpenseScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addExpense } = useExpenses();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId>('food');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    const parsed = parseFloat(amount.replace(',', '.'));
    if (!title.trim()) return setError('Please enter a title.');
    if (!parsed || parsed <= 0) return setError('Enter a valid amount.');

    addExpense({
      title: title.trim(),
      amount: Math.round(parsed * 100) / 100,
      category,
      date: new Date().toISOString(),
      note: note.trim() || undefined,
    });

    setTitle('');
    setAmount('');
    setNote('');
    setCategory('food');
    setError(null);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Amount</Text>
        <View style={styles.amountRow}>
          <Text style={styles.currency}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Lunch with team"
          placeholderTextColor={colors.textMuted}
        />

        <Text style={styles.label}>Category</Text>
        <CategoryPicker selected={category} onSelect={setCategory} />

        <Text style={styles.label}>Note (optional)</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={note}
          onChangeText={setNote}
          placeholder="Add a note…"
          placeholderTextColor={colors.textMuted}
          multiline
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <Button label="Save expense" onPress={handleSave} style={styles.save} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  currency: { color: colors.textMuted, fontSize: 28, fontWeight: '700' },
  amountInput: {
    flex: 1,
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
    paddingVertical: spacing.md,
    marginLeft: spacing.xs,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  multiline: { height: 90, textAlignVertical: 'top' },
  error: { color: colors.danger, marginTop: spacing.md, fontSize: 14 },
  save: { marginTop: spacing.lg },
});
