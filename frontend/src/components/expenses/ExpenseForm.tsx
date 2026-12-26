import { useState, type FormEvent } from 'react';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import type {
  CreateExpensePayload,
  CurrencyConfig,
  Expense,
  ExpenseCategory,
} from '../../types/expense';
import { getTodayISO } from '../../utils/format';

interface ExpenseFormProps {
  initialExpense?: Expense | null;
  currency: CurrencyConfig;
  submitLabel?: string;
  onSubmit: (payload: CreateExpensePayload) => Promise<void> | void;
  onCancel: () => void;
}

interface FormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export function ExpenseForm({
  initialExpense,
  currency,
  submitLabel,
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const [title, setTitle] = useState(initialExpense?.title ?? '');
  const [amount, setAmount] = useState(
    initialExpense ? String(initialExpense.amount) : ''
  );
  const [category, setCategory] = useState<ExpenseCategory | ''>(
    initialExpense?.category ?? ''
  );
  const [date, setDate] = useState(initialExpense?.date ?? getTodayISO());
  const [description, setDescription] = useState(
    initialExpense?.description ?? ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Expense title cannot be empty.';
    }

    const numericAmount = Number(amount);
    if (!amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Amount must be greater than zero.';
    }

    if (!category) {
      nextErrors.category = 'Please select a category.';
    }

    if (!date) {
      nextErrors.date = 'Expense date is required.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        amount: Number(Number(amount).toFixed(2)),
        category: category as ExpenseCategory,
        date,
        description: description.trim(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="expense-title"
          className="block text-sm font-medium text-slate-800 mb-1.5"
        >
          Expense Title <span className="text-red-600">*</span>
        </label>
        <input
          id="expense-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            clearError('title');
          }}
          placeholder="e.g. Monthly Electricity Bill"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'expense-title-error' : undefined}
          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
            errors.title ? 'border-red-400' : 'border-slate-300'
          }`}
        />
        {errors.title && (
          <p id="expense-title-error" className="mt-1.5 text-xs text-red-600">
            {errors.title}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="expense-amount"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Amount ({currency.symbol}) <span className="text-red-600">*</span>
          </label>
          <input
            id="expense-amount"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              clearError('amount');
            }}
            placeholder="0.00"
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? 'expense-amount-error' : undefined}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
              errors.amount ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {errors.amount && (
            <p id="expense-amount-error" className="mt-1.5 text-xs text-red-600">
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="expense-date"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Expense Date <span className="text-red-600">*</span>
          </label>
          <input
            id="expense-date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearError('date');
            }}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'expense-date-error' : undefined}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm tabular-nums text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
              errors.date ? 'border-red-400' : 'border-slate-300'
            }`}
          />
          {errors.date && (
            <p id="expense-date-error" className="mt-1.5 text-xs text-red-600">
              {errors.date}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="expense-category"
          className="block text-sm font-medium text-slate-800 mb-1.5"
        >
          Category <span className="text-red-600">*</span>
        </label>
        <select
          id="expense-category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value as ExpenseCategory | '');
            clearError('category');
          }}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? 'expense-category-error' : undefined}
          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
            category ? 'text-slate-900' : 'text-slate-400'
          } ${errors.category ? 'border-red-400' : 'border-slate-300'}`}
        >
          <option value="">Select a category</option>
          {EXPENSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="text-slate-900">
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p id="expense-category-error" className="mt-1.5 text-xs text-red-600">
            {errors.category}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="expense-description"
          className="block text-sm font-medium text-slate-800 mb-1.5"
        >
          Description <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <textarea
          id="expense-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add notes such as merchant name, payment method, or purpose"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
        />
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap disabled:opacity-60"
        >
          {isSubmitting
            ? 'Saving...'
            : submitLabel ?? (initialExpense ? 'Update Expense' : 'Save Expense')}
        </button>
      </div>
    </form>
  );
}
