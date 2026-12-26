import { useEffect } from 'react';
import { X } from 'lucide-react';
import type {
  CreateExpensePayload,
  CurrencyConfig,
  Expense,
} from '../../types/expense';
import { ExpenseForm } from './ExpenseForm';

interface ExpenseModalProps {
  open: boolean;
  editingExpense: Expense | null;
  currency: CurrencyConfig;
  onSubmit: (payload: CreateExpensePayload) => Promise<void> | void;
  onClose: () => void;
}

export function ExpenseModal({
  open,
  editingExpense,
  currency,
  onSubmit,
  onClose,
}: ExpenseModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div>
            <h2
              id="expense-modal-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {editingExpense ? 'Edit Expense' : 'Quick Add Expense'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editingExpense
                ? `Updating record #${editingExpense.id}`
                : 'Record a new daily expense entry'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto">
          <ExpenseForm
            key={editingExpense ? `edit-${editingExpense.id}` : 'create-new'}
            initialExpense={editingExpense}
            currency={currency}
            submitLabel={editingExpense ? 'Save Changes' : 'Save Expense'}
            onSubmit={onSubmit}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
