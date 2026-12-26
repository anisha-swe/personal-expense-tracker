import { ArrowRight, Pencil, Plus, Trash2 } from 'lucide-react';
import { CategoryPieChart } from '../components/charts/CategoryPieChart';
import { MonthlyBarChart } from '../components/charts/MonthlyBarChart';
import { EmptyState } from '../components/common/EmptyState';
import type { AppPage, CurrencyConfig, Expense } from '../types/expense';
import {
  calculateSummary,
  getCategoryBreakdown,
  getMonthlySeries,
} from '../utils/analytics';
import {
  formatCurrency,
  formatDisplayDate,
  formatMonthLabel,
} from '../utils/format';

interface DashboardPageProps {
  expenses: Expense[];
  currency: CurrencyConfig;
  onQuickAdd: () => void;
  onEdit: (expense: Expense) => void;
  onRequestDelete: (expense: Expense) => void;
  onNavigate: (page: AppPage) => void;
}

export function DashboardPage({
  expenses,
  currency,
  onQuickAdd,
  onEdit,
  onRequestDelete,
  onNavigate,
}: DashboardPageProps) {
  const summary = calculateSummary(expenses);
  const monthlySeries = getMonthlySeries(expenses, 6);
  const categoryBreakdown = getCategoryBreakdown(expenses);
  const recentTransactions = expenses.slice(0, 6);
  const currentMonthLabel = formatMonthLabel(summary.currentMonthKey).label;

  const monthDiff = summary.thisMonthTotal - summary.prevMonthTotal;
  const monthDiffPct =
    summary.prevMonthTotal > 0
      ? ((monthDiff / summary.prevMonthTotal) * 100).toFixed(1)
      : null;

  return (
    <div className="space-y-6">
      {/* Intro row with concise context and quick action */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">
            Financial overview for <span className="font-medium text-slate-900">{currentMonthLabel}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onQuickAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-emerald-600" />
          Quick Add Expense
        </button>
      </div>

      {/* 4 Summary KPI cards */}
      <section
        aria-label="Expense summary"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Total Expenses</p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {formatCurrency(summary.totalExpenses, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            Avg. {formatCurrency(summary.averageTransaction, currency)} per entry
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            This Month&apos;s Expenses
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {formatCurrency(summary.thisMonthTotal, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {monthDiffPct !== null ? (
              <>
                <span
                  className={
                    monthDiff > 0 ? 'text-amber-700 font-medium' : 'text-emerald-700 font-medium'
                  }
                >
                  {monthDiff > 0 ? '+' : ''}
                  {monthDiffPct}%
                </span>{' '}
                vs last month · {summary.thisMonthCount} entries
              </>
            ) : (
              `${summary.thisMonthCount} entries in ${currentMonthLabel}`
            )}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">
            Number of Transactions
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {summary.transactionCount}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            Across {categoryBreakdown.length} active categories
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Highest Expense</p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
            {summary.highestExpense
              ? formatCurrency(summary.highestExpense.amount, currency)
              : formatCurrency(0, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 truncate">
            {summary.highestExpense
              ? `${summary.highestExpense.title} · ${summary.highestExpense.category}`
              : 'No expenses recorded yet'}
          </p>
        </div>
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col min-w-0">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Monthly Expenses
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Total spending across the last 6 months
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-xs font-medium text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
            >
              View reports
            </button>
          </div>
          <div className="flex-1 flex items-center">
            <MonthlyBarChart data={monthlySeries} currency={currency} height={280} />
          </div>
        </div>

        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col min-w-0">
          <div className="mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Expenses by Category
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Distribution across all recorded entries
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

      {/* Recent transactions table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Recent Transactions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest recorded expenses sorted by date
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 whitespace-nowrap self-start sm:self-auto"
          >
            View all transactions
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <EmptyState
            title="No expenses recorded yet"
            description="Start tracking your daily spending by adding your first expense entry."
            action={
              <button
                type="button"
                onClick={onQuickAdd}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add First Expense
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6 whitespace-nowrap">Title</th>
                  <th className="py-3 px-4 whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 whitespace-nowrap">Date</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Amount</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentTransactions.map((expense) => (
                  <tr
                    key={expense.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-6 min-w-[200px]">
                      <div className="font-medium text-slate-900">
                        {expense.title}
                      </div>
                      {expense.description && (
                        <div className="text-xs text-slate-500 truncate max-w-[300px] mt-0.5">
                          {expense.description}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {expense.category}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDisplayDate(expense.date)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(expense.amount, currency)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          aria-label={`Edit ${expense.title}`}
                          className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestDelete(expense)}
                          aria-label={`Delete ${expense.title}`}
                          className="p-1.5 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
