import { API_CONFIG } from './apiConfig';

import type {
  CreateExpensePayload,
  Expense,
  UpdateExpensePayload,
} from '../types/expense';

const API_URL = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.expenses}`;

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API Error: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const expenseService = {
  // Fetch all expenses from MySQL
  async getAll(): Promise<Expense[]> {
    const response = await fetch(API_URL);
    const data = await handleResponse<Expense[]>(response);

    return [...data].sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime() ||
        b.id - a.id
    );
  },

  // Add a new expense
  async create(payload: CreateExpensePayload): Promise<Expense> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return handleResponse<Expense>(response);
  },

  // Update an existing expense
  async update(
    id: number,
    payload: UpdateExpensePayload
  ): Promise<Expense> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return handleResponse<Expense>(response);
  },

  // Delete an expense
  // Delete an expense
async remove(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API Error: ${response.status}`);
  }
},

  // Demo reset is disabled because expenses are now stored in MySQL
  async resetDemoData(): Promise<Expense[]> {
    throw new Error('Demo data reset is disabled when using MySQL.');
  },
};