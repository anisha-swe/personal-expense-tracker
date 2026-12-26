import { useCallback, useEffect, useState } from 'react';
import { expenseService } from '../services/expenseService';
import type {
  CreateExpensePayload,
  Expense,
  UpdateExpensePayload,
} from '../types/expense';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadExpenses = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await expenseService.getAll();
      setExpenses(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load expense records.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExpenses();
  }, [loadExpenses]);

  const addExpense = useCallback(async (payload: CreateExpensePayload) => {
    const created = await expenseService.create(payload);

    setExpenses((prev) =>
      [created, ...prev].sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime() ||
          b.id - a.id
      )
    );

    return created;
  }, []);

  const updateExpense = useCallback(
    async (id: number, payload: UpdateExpensePayload) => {
      const updated = await expenseService.update(id, payload);

      setExpenses((prev) =>
        prev
          .map((item) => (item.id === id ? updated : item))
          .sort(
            (a, b) =>
              new Date(b.date).getTime() - new Date(a.date).getTime() ||
              b.id - a.id
          )
      );

      return updated;
    },
    []
  );

  const deleteExpense = useCallback(async (id: number) => {
    await expenseService.remove(id);
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    expenses,
    isLoading,
    error,
    reload: loadExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}