import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { EXPENSE_CATEGORIES } from '../constants/categories';
import type {
  CreateExpensePayload,
  CurrencyConfig,
  Expense,
} from '../types/expense';
import { formatCurrency, formatDisplayDate } from '../utils/format';

interface AddExpensePageProps {
  currency: CurrencyConfig;
  recentExpenses: Expense[];
  onSubmit: (payload: CreateExpensePayload) => Promise<void>;
  onCancel: () => void;
}

export function AddExpensePage({
  currency,
  recentExpenses,
  onSubmit,
  onCancel,
}: AddExpensePageProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main form card */}
      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="mb-6 pb-4 border-b border-slate-100">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Record a New Expense
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Enter transaction details below. Fields marked with an asterisk are required.
          </p>
        </div>

        <ExpenseForm
          currency={currency}
          submitLabel="Save Expense"
          onSubmit={onSubmit}
          onCancel={onCancel}
        />
      </section>

      {/* Secondary context column */}
      <aside className="lg:col-span-5 space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="font-display text-sm font-semibold text-slate-900">
            Supported Categories
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Every entry is categorized into one of eight standard groups for clean monthly reporting:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700">
            {EXPENSE_CATEGORIES.map((category) => (
              <div key={category} className="flex items-center gap-2">
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span>{category}</span>
              </div>
            ))}
          </div>
        </div>

        {recentExpenses.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Recently Added
            </h3>
            <ul className="divide-y divide-slate-100 text-sm">
              {recentExpenses.slice(0, 4).map((item) => (
                <li
                  key={item.id}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {item.category} · {formatDisplayDate(item.date)}
                    </p>
                  </div>
                  <span className="font-medium text-slate-900 tabular-nums shrink-0">
                    {formatCurrency(item.amount, currency)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
