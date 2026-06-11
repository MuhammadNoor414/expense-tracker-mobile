import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense } from '@/types';

const STORAGE_KEY = '@expenses';

export const loadExpenses = async (): Promise<Expense[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Failed to load expenses', err);
    return [];
  }
};

export const saveExpenses = async (expenses: Expense[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (err) {
    console.warn('Failed to save expenses', err);
  }
};
