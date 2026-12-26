import { useMemo, useState } from 'react';
import { CategoryPieChart } from '../components/charts/CategoryPieChart';
import { MonthlyBarChart } from '../components/charts/MonthlyBarChart';
import { TrendAreaChart } from '../components/charts/TrendAreaChart';
import { EmptyState } from '../components/common/EmptyState';
import type { CurrencyConfig, Expense } from '../types/expense';
import {
  getAvailableMonths,
  getCategoryBreakdown,
  getMonthlySeries,
} from '../utils/analytics';
import { formatCurrency, formatMonthLabel } from '../utils/format';

interface ReportsPageProps {
  expenses: Expense[];
  currency: CurrencyConfig;
}

export function ReportsPage({ expenses, currency }: ReportsPageProps) {
  const availableMonths = useMemo(
    () => getAvailableMonths(expenses),
    [expenses]
  );
  const [selectedMonth, setSelectedMonth] = useState<string>('ALL');

  const scopedExpenses = useMemo(() => {
    if (selectedMonth === 'ALL') return expenses;
    return expenses.filter((item) => item.date.startsWith(selectedMonth));
  }, [expenses, selectedMonth]);

  const totalSpent = useMemo(
    () => scopedExpenses.reduce((sum, item) => sum + item.amount, 0),
    [scopedExpenses]
  );

  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(scopedExpenses),
    [scopedExpenses]
  );

  const monthlySeries = useMemo(
    () => getMonthlySeries(expenses, 6),
    [expenses]
  );

  const highestCategory = categoryBreakdown[0] ?? null;
  const averageMonthlySpend = useMemo(() => {
    const activeMonths = monthlySeries.filter((m) => m.total > 0);
    if (activeMonths.length === 0) return 0;
    return (
      activeMonths.reduce((sum, m) => sum + m.total, 0) / activeMonths.length
    );
  }, [monthlySeries]);

  const periodLabel =
    selectedMonth === 'ALL'
      ? 'All Recorded Months'
      : formatMonthLabel(selectedMonth).label;

  return (
    <div className="space-y-6">
      {/* Period filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-slate-600">
          Showing analytics for{' '}
          <span className="font-medium text-slate-900">{periodLabel}</span>
        </p>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="report-month-select"
            className="text-xs font-medium text-slate-500 whitespace-nowrap"
          >
            Report Period
          </label>
          <select
            id="report-month-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          >
            <option value="ALL">All Months</option>
            {availableMonths.map((monthKey) => (
              <option key={monthKey} value={monthKey}>
                {formatMonthLabel(monthKey).label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Report summary metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            {selectedMonth === 'ALL' ? 'Total Period Spending' : 'Monthly Total Expenses'}
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {formatCurrency(totalSpent, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {scopedExpenses.length}{' '}
            {scopedExpenses.length === 1 ? 'transaction' : 'transactions'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            Highest Spending Category
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tracking-tight truncate">
            {highestCategory ? highestCategory.category : '—'}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {highestCategory
              ? `${formatCurrency(highestCategory.total, currency)} · ${highestCategory.percentage}% share`
              : 'No data in selected period'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            6-Month Average Spending
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {formatCurrency(averageMonthlySpend, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Based on active recorded months
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            Average Transaction Size
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {formatCurrency(
              scopedExpenses.length > 0 ? totalSpent / scopedExpenses.length : 0,
              currency
            )}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            Across {categoryBreakdown.length} categories
          </p>
        </div>
      </section>

      {/* Spending trends & category distribution */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col min-w-0">
          <div className="mb-5">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Monthly Spending Trends
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Six-month trajectory of recorded daily expenses
            </p>
          </div>
          <div className="flex-1 flex items-center">
            <TrendAreaChart data={monthlySeries} currency={currency} height={280} />
          </div>
        </div>

        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col min-w-0">
          <div className="mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Category-Wise Spending
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Share of spending for {periodLabel}
            </p>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <CategoryPieChart
              data={categoryBreakdown}
              currency={currency}
              height={220}
              showLegend
            />
          </div>
        </div>
      </section>

      {/* Comparison bar chart & category breakdown table */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-6 bg-white border border-slate-200 rounded-xl p-6 overflow-hidden">
          <div className="mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Category Breakdown
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked totals for {periodLabel}
            </p>
          </div>

          {categoryBreakdown.length === 0 ? (
            <EmptyState
              title="No expenses for this period"
              description="Choose another month or add new expense entries to view category analytics."
            />
          ) : (
            <div className="overflow-x-auto -mx-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="py-2.5 px-6 whitespace-nowrap">Category</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">Entries</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">Share</th>
                    <th className="py-2.5 px-6 text-right whitespace-nowrap">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {categoryBreakdown.map((item) => (
                    <tr key={item.category} className="hover:bg-slate-50/60">
                      <td className="py-3 px-6 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-2.5 rounded-[3px] shrink-0"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-slate-800">
                            {item.category}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-600 tabular-nums">
                        {item.count}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-600 tabular-nums">
                        <div className="inline-flex items-center justify-end gap-2">
                          <div className="hidden sm:block w-14 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.min(item.percentage, 100)}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </div>
                          <span>{item.percentage}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-6 text-right font-medium text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(item.total, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="xl:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col min-w-0">
          <div className="mb-5">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Monthly Total Comparison
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Side-by-side comparison of monthly spending totals
            </p>
          </div>
          <div className="flex-1 flex items-center">
            <MonthlyBarChart data={monthlySeries} currency={currency} height={260} />
          </div>
        </div>
      </section>
    </div>
  );
}
