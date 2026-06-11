import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Expense } from '@/types';
import { loadExpenses, saveExpenses } from '@/utils/storage';

interface ExpenseContextValue {
  expenses: Expense[];
  loading: boolean;
  addExpense: (data: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  totalSpent: number;
}

const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

const makeId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses().then((stored) => {
      setExpenses(stored);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading) saveExpenses(expenses);
  }, [expenses, loading]);

  const addExpense = (data: Omit<Expense, 'id'>) => {
    setExpenses((prev) =>
      [{ ...data, id: makeId() }, ...prev].sort(
        (a, b) => +new Date(b.date) - +new Date(a.date)
      )
    );
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const value = useMemo(
    () => ({ expenses, loading, addExpense, deleteExpense, totalSpent }),
    [expenses, loading, totalSpent]
  );

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};

export const useExpenses = (): ExpenseContextValue => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpenseProvider');
  return ctx;
};
