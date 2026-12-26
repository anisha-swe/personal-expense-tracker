import type { CurrencyConfig } from '../types/expense';

export function formatCurrency(
  amount: number,
  currency: CurrencyConfig,
  options?: { compact?: boolean; decimals?: number }
): string {
  const decimals = options?.decimals ?? (Number.isInteger(amount) ? 0 : 2);
  if (options?.compact && Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount);
  }
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: decimals,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatMonthLabel(monthKey: string): {
  label: string;
  shortLabel: string;
} {
  const [year, month] = monthKey.split('-').map(Number);
  const dateObj = new Date(year, month - 1, 1);
  return {
    label: dateObj.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    }),
    shortLabel: dateObj.toLocaleDateString('en-IN', {
      month: 'short',
    }),
  };
}

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCurrentMonthKey(): string {
  return getTodayISO().slice(0, 7);
}
