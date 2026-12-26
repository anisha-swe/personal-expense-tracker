import { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  Download,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { EXPENSE_CATEGORIES } from '../constants/categories';
import type {
  CurrencyConfig,
  Expense,
  ExpenseCategory,
  ExpenseFilters,
  SortField,
} from '../types/expense';
import {
  exportExpensesToCsv,
  filterAndSortExpenses,
} from '../utils/analytics';
import { formatCurrency, formatDisplayDate } from '../utils/format';

interface ExpensesPageProps {
  expenses: Expense[];
  currency: CurrencyConfig;
  onQuickAdd: () => void;
  onEdit: (expense: Expense) => void;
  onRequestDelete: (expense: Expense) => void;
}

const DEFAULT_FILTERS: ExpenseFilters = {
  search: '',
  category: 'All',
  startDate: '',
  endDate: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

export function ExpensesPage({
  expenses,
  currency,
  onQuickAdd,
  onEdit,
  onRequestDelete,
}: ExpensesPageProps) {
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);

  const filteredExpenses = useMemo(
    () => filterAndSortExpenses(expenses, filters),
    [expenses, filters]
  );

  const filteredTotal = useMemo(
    () => filteredExpenses.reduce((sum, item) => sum + item.amount, 0),
    [filteredExpenses]
  );

  const hasActiveFilters =
    filters.search !== '' ||
    filters.category !== 'All' ||
    filters.startDate !== '' ||
    filters.endDate !== '';

  const toggleSort = (field: SortField) => {
    setFilters((prev) => ({
      ...prev,
      sortBy: field,
      sortOrder:
        prev.sortBy === field && prev.sortOrder === 'desc' ? 'asc' : 'desc',
    }));
  };

  return (
    <div className="space-y-5">
      {/* Toolbar summary & actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="text-sm text-slate-600 tabular-nums">
          Showing <span className="font-semibold text-slate-900">{filteredExpenses.length}</span> of{' '}
          <span className="font-medium text-slate-900">{expenses.length}</span> records
          <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
          Subtotal:{' '}
          <span className="font-semibold text-slate-900">
            {formatCurrency(filteredTotal, currency)}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => exportExpensesToCsv(filteredExpenses)}
            disabled={filteredExpenses.length === 0}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onQuickAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Expense
          </button>
        </div>
      </div>

      {/* Filter & search controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
          <div className="sm:col-span-2 lg:col-span-4 relative">
            <label htmlFor="manage-search" className="sr-only">
              Search expenses
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="manage-search"
              type="text"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="Search by title, note, or ID..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="manage-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="manage-category"
              value={filters.category}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  category: e.target.value as ExpenseCategory | 'All',
                }))
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="manage-start-date" className="sr-only">
              From date
            </label>
            <input
              id="manage-start-date"
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, startDate: e.target.value }))
              }
              title="Filter from date"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="manage-end-date" className="sr-only">
              To date
            </label>
            <input
              id="manage-end-date"
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, endDate: e.target.value }))
              }
              title="Filter to date"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="manage-sort" className="sr-only">
              Sort expenses
            </label>
            <select
              id="manage-sort"
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-') as [
                  SortField,
                  'asc' | 'desc',
                ];
                setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            >
              <option value="date-desc">Date (Newest first)</option>
              <option value="date-asc">Date (Oldest first)</option>
              <option value="amount-desc">Amount (High to low)</option>
              <option value="amount-asc">Amount (Low to high)</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span>Filters active</span>
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" />
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Expense table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filteredExpenses.length === 0 ? (
          <EmptyState
            title={
              expenses.length === 0
                ? 'No expenses added yet'
                : 'No matching expenses found'
            }
            description={
              expenses.length === 0
                ? 'Add your first expense record to start organizing your spending.'
                : 'Try adjusting your search query, category filter, or date range.'
            }
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onQuickAdd}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Expense
                </button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6 whitespace-nowrap">ID</th>
                  <th className="py-3 px-4 whitespace-nowrap">Title & Description</th>
                  <th className="py-3 px-4 whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('date')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                    >
                      Date
                      <ArrowDownUp className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('amount')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors ml-auto"
                    >
                      Amount
                      <ArrowDownUp className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-6 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredExpenses.map((expense) => (
                  <tr
                    key={expense.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      #{expense.id}
                    </td>
                    <td className="py-3.5 px-4 min-w-[220px]">
                      <div className="font-medium text-slate-900">
                        {expense.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate max-w-[340px] mt-0.5">
                        {expense.description || 'No description provided'}
                      </div>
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
