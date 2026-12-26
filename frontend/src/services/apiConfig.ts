/**
 * API configuration placeholder for future Java + JDBC + MySQL REST backend integration.
 *
 * When your Java backend is ready:
 * 1. Set VITE_API_BASE_URL in a local .env file (for example: http://localhost:8080/api)
 * 2. Update USE_MOCK_DATA in expenseService.ts to false
 * 3. Ensure your backend exposes the endpoints below with CORS enabled.
 */

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  endpoints: {
    expenses: '/expenses',
    expenseById: (id: number) => `/expenses/${id}`,
  },
};
