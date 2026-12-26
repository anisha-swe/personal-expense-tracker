/**
 * Core domain types for the Personal Expense Tracker frontend.
 * These interfaces match the expected JSON contract for future
 * Java + JDBC + MySQL REST API integration.
 */

export type ExpenseCategory =
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Education'
  | 'Healthcare'
  | 'Bills'
  | 'Entertainment'
  | 'Other';

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO format: YYYY-MM-DD
  description: string;
}

export interface CreateExpensePayload {
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  description: string;
}

export type UpdateExpensePayload = Partial<CreateExpensePayload>;

export type SortField = 'date' | 'amount' | 'title';
export type SortOrder = 'asc' | 'desc';

export interface ExpenseFilters {
  search: string;
  category: ExpenseCategory | 'All';
  startDate: string;
  endDate: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}

export type AppPage =
  | 'dashboard'
  | 'expenses'
  | 'add-expense'
  | 'history'
  | 'reports';

export interface CurrencyConfig {
  code: 'INR' | 'USD';
  symbol: string;
  locale: string;
}

export interface MonthlyTotalPoint {
  monthKey: string; // YYYY-MM
  label: string; // e.g. "Dec 2026"
  shortLabel: string; // e.g. "Dec"
  total: number;
  count: number;
}

export interface CategoryTotalPoint {
  category: ExpenseCategory;
  total: number;
  count: number;
  percentage: number;
  color: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error';
  title: string;
  message?: string;
}
