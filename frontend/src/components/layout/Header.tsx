import { Menu, Plus } from 'lucide-react';
import type { AppPage } from '../../types/expense';

interface HeaderProps {
  activePage: AppPage;
  onOpenMobileMenu: () => void;
  onQuickAdd: () => void;
}

const PAGE_TITLES: Record<AppPage, { title: string; breadcrumb: string }> = {
  dashboard: { title: 'Dashboard', breadcrumb: 'Overview' },
  expenses: { title: 'Expense Management', breadcrumb: 'Manage' },
  'add-expense': { title: 'Add Expense', breadcrumb: 'New Entry' },
  history: { title: 'Transaction History', breadcrumb: 'Archive' },
  reports: { title: 'Monthly Reports', breadcrumb: 'Analytics' },
};

export function Header({
  activePage,
  onOpenMobileMenu,
  onQuickAdd,
}: HeaderProps) {
  const info = PAGE_TITLES[activePage];

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="hidden sm:inline whitespace-nowrap">
              Personal Expense Tracker
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="text-slate-600 font-medium whitespace-nowrap">
              {info.breadcrumb}
            </span>
          </div>
          <h1 className="font-display text-lg sm:text-xl font-semibold text-slate-900 tracking-tight truncate leading-tight">
            {info.title}
          </h1>
        </div>
      </div>

      {activePage !== 'add-expense' && (
        <button
          type="button"
          onClick={onQuickAdd}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Add Expense</span>
          <span className="sm:hidden">Add</span>
        </button>
      )}
    </header>
  );
}
