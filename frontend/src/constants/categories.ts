import type { ExpenseCategory } from '../types/expense';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Travel',
  'Shopping',
  'Education',
  'Healthcare',
  'Bills',
  'Entertainment',
  'Other',
];

/**
 * Restrained navy / emerald / slate palette tailored for charts.
 * Intentionally avoids garish or cartoonish rainbow colors.
 */
export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#059669',
  Travel: '#0f172a',
  Education: '#0d9488',
  Bills: '#d97706',
  Shopping: '#475569',
  Healthcare: '#0284c7',
  Entertainment: '#64748b',
  Other: '#94a3b8',
};

export const CURRENCY_OPTIONS = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', locale: 'en-US' },
} as const;
