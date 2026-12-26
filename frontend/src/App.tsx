import { useCallback, useEffect, useState } from 'react';
import { ConfirmDialog } from './components/common/ConfirmDialog';
import { ToastContainer } from './components/common/Toast';
import { ExpenseModal } from './components/expenses/ExpenseModal';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { CURRENCY_OPTIONS } from './constants/categories';
import { useExpenses } from './hooks/useExpenses';
import { AddExpensePage } from './pages/AddExpensePage';
import { DashboardPage } from './pages/DashboardPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { HistoryPage } from './pages/HistoryPage';
import { ReportsPage } from './pages/ReportsPage';
import type {
  AppPage,
  CreateExpensePayload,
  Expense,
  ToastMessage,
} from './types/expense';

const CURRENCY_STORAGE_KEY = 'pet_currency_v1';

export default function App() {
  const {
    expenses,
    isLoading,
    error,
    reload,
    addExpense,
    updateExpense,
    deleteExpense,
    
  } = useExpenses();

  const [activePage, setActivePage] = useState<AppPage>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [currencyCode, setCurrencyCode] = useState<'INR' | 'USD'>(() => {
    try {
      const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === 'INR' || saved === 'USD') return saved;
    } catch {
      // default INR
    }
    return 'INR';
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const currency = CURRENCY_OPTIONS[currencyCode];

  const handleChangeCurrency = (code: 'INR' | 'USD') => {
    setCurrencyCode(code);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
  };

  const pushToast = useCallback(
    (type: ToastMessage['type'], title: string, message?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, title, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePage]);

  const handleOpenQuickAdd = () => {
    setEditingExpense(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setModalOpen(true);
  };

  const handleModalSubmit = async (payload: CreateExpensePayload) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, payload);
        pushToast(
          'success',
          'Expense updated',
          `"${payload.title}" has been saved.`
        );
      } else {
        await addExpense(payload);
        pushToast(
          'success',
          'Expense added',
          `"${payload.title}" has been recorded.`
        );
      }
      setModalOpen(false);
      setEditingExpense(null);
    } catch (err) {
      pushToast(
        'error',
        'Unable to save expense',
        err instanceof Error ? err.message : 'Please try again.'
      );
    }
  };

  const handleAddPageSubmit = async (payload: CreateExpensePayload) => {
    try {
      await addExpense(payload);
      pushToast(
        'success',
        'Expense saved',
        `"${payload.title}" was added to your ledger.`
      );
      setActivePage('expenses');
    } catch (err) {
      pushToast(
        'error',
        'Unable to save expense',
        err instanceof Error ? err.message : 'Please try again.'
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteExpense(deleteTarget.id);
      pushToast(
        'success',
        'Expense deleted',
        `"${deleteTarget.title}" was removed.`
      );
      setDeleteTarget(null);
    } catch (err) {
      pushToast(
        'error',
        'Delete failed',
        err instanceof Error ? err.message : 'Could not delete this record.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        currency={currency}
        onChangeCurrency={handleChangeCurrency}
        
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          activePage={activePage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickAdd={handleOpenQuickAdd}
        />

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {error ? (
            <div className="bg-white border border-red-200 rounded-xl p-6 text-center max-w-md mx-auto my-12">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Could not load expenses
              </h2>
              <p className="mt-2 text-sm text-slate-600">{error}</p>
              <button
                type="button"
                onClick={() => void reload()}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : isLoading ? (
            <div
              aria-label="Loading expenses"
              className="space-y-6 animate-pulse"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-[112px] rounded-xl bg-white border border-slate-200"
                  />
                ))}
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-7 h-[340px] rounded-xl bg-white border border-slate-200" />
                <div className="xl:col-span-5 h-[340px] rounded-xl bg-white border border-slate-200" />
              </div>
              <div className="h-[280px] rounded-xl bg-white border border-slate-200" />
            </div>
          ) : (
            <>
              {activePage === 'dashboard' && (
                <DashboardPage
                  expenses={expenses}
                  currency={currency}
                  onQuickAdd={handleOpenQuickAdd}
                  onEdit={handleOpenEdit}
                  onRequestDelete={setDeleteTarget}
                  onNavigate={setActivePage}
                />
              )}

              {activePage === 'expenses' && (
                <ExpensesPage
                  expenses={expenses}
                  currency={currency}
                  onQuickAdd={handleOpenQuickAdd}
                  onEdit={handleOpenEdit}
                  onRequestDelete={setDeleteTarget}
                />
              )}

              {activePage === 'add-expense' && (
                <AddExpensePage
                  currency={currency}
                  recentExpenses={expenses}
                  onSubmit={handleAddPageSubmit}
                  onCancel={() => setActivePage('dashboard')}
                />
              )}

              {activePage === 'history' && (
                <HistoryPage
                  expenses={expenses}
                  currency={currency}
                  onEdit={handleOpenEdit}
                  onRequestDelete={setDeleteTarget}
                />
              )}

              {activePage === 'reports' && (
                <ReportsPage expenses={expenses} currency={currency} />
              )}
            </>
          )}
        </main>
      </div>

      <ExpenseModal
        open={modalOpen}
        editingExpense={editingExpense}
        currency={currency}
        onSubmit={handleModalSubmit}
        onClose={() => {
          setModalOpen(false);
          setEditingExpense(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this expense?"
        description={
          deleteTarget
            ? `Are you sure you want to permanently remove "${deleteTarget.title}" (record #${deleteTarget.id})? This action cannot be undone.`
            : ''
        }
        isBusy={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
