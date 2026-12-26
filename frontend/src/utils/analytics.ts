import { CATEGORY_COLORS } from '../constants/categories';
import type {
  CategoryTotalPoint,
  Expense,
  ExpenseFilters,
  MonthlyTotalPoint,
} from '../types/expense';
import { formatMonthLabel, getCurrentMonthKey } from './format';

export function filterAndSortExpenses(
  expenses: Expense[],
  filters: ExpenseFilters
): Expense[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = expenses.filter((expense) => {
    if (
      query &&
      !expense.title.toLowerCase().includes(query) &&
      !expense.description.toLowerCase().includes(query) &&
      !String(expense.id).includes(query)
    ) {
      return false;
    }
    if (filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }
    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }
    if (filters.endDate && expense.date > filters.endDate) {
      return false;
    }
    return true;
  });

  const direction = filters.sortOrder === 'asc' ? 1 : -1;

  return filtered.sort((a, b) => {
    if (filters.sortBy === 'amount') {
      return (a.amount - b.amount) * direction;
    }
    if (filters.sortBy === 'title') {
      return a.title.localeCompare(b.title) * direction;
    }
    // Default: sort by date, then id
    const dateDiff = a.date.localeCompare(b.date);
    if (dateDiff !== 0) return dateDiff * direction;
    return (a.id - b.id) * direction;
  });
}

export function calculateSummary(expenses: Expense[]) {
  const currentMonthKey = getCurrentMonthKey();
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  const thisMonthItems = expenses.filter((item) =>
    item.date.startsWith(currentMonthKey)
  );
  const thisMonthTotal = thisMonthItems.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  // Previous month calculation for comparison context
  const [yr, mo] = currentMonthKey.split('-').map(Number);
  const prevDate = new Date(yr, mo - 2, 1);
  const prevMonthKey = `${prevDate.getFullYear()}-${String(
    prevDate.getMonth() + 1
  ).padStart(2, '0')}`;
  const prevMonthTotal = expenses
    .filter((item) => item.date.startsWith(prevMonthKey))
    .reduce((sum, item) => sum + item.amount, 0);

  const highestExpense = expenses.reduce<Expense | null>(
    (max, item) => (!max || item.amount > max.amount ? item : max),
    null
  );

  const averageTransaction =
    expenses.length > 0 ? totalExpenses / expenses.length : 0;

  return {
    totalExpenses,
    thisMonthTotal,
    thisMonthCount: thisMonthItems.length,
    prevMonthTotal,
    transactionCount: expenses.length,
    highestExpense,
    averageTransaction,
    currentMonthKey,
  };
}

export function getMonthlySeries(
  expenses: Expense[],
  monthCount = 6
): MonthlyTotalPoint[] {
  const map = new Map<string, { total: number; count: number }>();

  // Build continuous trailing months ending at current month
  const currentKey = getCurrentMonthKey();
  const [curYear, curMonth] = currentKey.split('-').map(Number);
  const keys: string[] = [];

  for (let i = monthCount - 1; i >= 0; i--) {
    const d = new Date(curYear, curMonth - 1 - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    keys.push(key);
    map.set(key, { total: 0, count: 0 });
  }

  for (const item of expenses) {
    const key = item.date.slice(0, 7);
    if (map.has(key)) {
      const current = map.get(key)!;
      current.total += item.amount;
      current.count += 1;
    } else if (monthCount >= 12) {
      map.set(key, { total: item.amount, count: 1 });
      keys.push(key);
    }
  }

  return Array.from(new Set(keys))
    .sort()
    .map((key) => {
      const entry = map.get(key) ?? { total: 0, count: 0 };
      const { label, shortLabel } = formatMonthLabel(key);
      return {
        monthKey: key,
        label,
        shortLabel,
        total: Number(entry.total.toFixed(2)),
        count: entry.count,
      };
    });
}

export function getAvailableMonths(expenses: Expense[]): string[] {
  const set = new Set<string>();
  set.add(getCurrentMonthKey());
  for (const e of expenses) {
    if (e.date && e.date.length >= 7) {
      set.add(e.date.slice(0, 7));
    }
  }
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

export function getCategoryBreakdown(
  expenses: Expense[]
): CategoryTotalPoint[] {
  const totals = new Map<string, { total: number; count: number }>();
  let grandTotal = 0;

  for (const item of expenses) {
    grandTotal += item.amount;
    const entry = totals.get(item.category) ?? { total: 0, count: 0 };
    entry.total += item.amount;
    entry.count += 1;
    totals.set(item.category, entry);
  }

  return Array.from(totals.entries())
    .map(([category, data]) => {
      const cat = category as CategoryTotalPoint['category'];
      return {
        category: cat,
        total: Number(data.total.toFixed(2)),
        count: data.count,
        percentage:
          grandTotal > 0 ? Number(((data.total / grandTotal) * 100).toFixed(1)) : 0,
        color: CATEGORY_COLORS[cat] || '#94a3b8',
      };
    })
    .sort((a, b) => b.total - a.total);
}

export function exportExpensesToCsv(expenses: Expense[]): void {
  const header = ['Expense ID', 'Title', 'Amount', 'Category', 'Date', 'Description'];
  const escape = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = expenses.map((e) =>
    [e.id, e.title, e.amount, e.category, e.date, e.description]
      .map(escape)
      .join(',')
  );
  const csvContent = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `expenses-export-${getCurrentMonthKey()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
