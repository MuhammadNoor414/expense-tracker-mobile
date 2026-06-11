import { Category } from '@/types';

export const colors = {
  background: '#0f172a',
  surface: '#1e293b',
  surfaceAlt: '#334155',
  primary: '#6366f1',
  primaryDark: '#4f46e5',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  border: '#334155',
  success: '#22c55e',
  danger: '#ef4444',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 999,
};

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food', icon: '🍔', color: '#f97316' },
  { id: 'transport', label: 'Transport', icon: '🚗', color: '#3b82f6' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: '#ec4899' },
  { id: 'bills', label: 'Bills', icon: '🧾', color: '#eab308' },
  { id: 'entertainment', label: 'Fun', icon: '🎬', color: '#a855f7' },
  { id: 'health', label: 'Health', icon: '💊', color: '#14b8a6' },
  { id: 'other', label: 'Other', icon: '📦', color: '#64748b' },
];

export const getCategory = (id: string): Category =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
