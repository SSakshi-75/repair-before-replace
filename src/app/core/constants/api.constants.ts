/**
 * REST API endpoint constants for upcoming Node.js + Express + MongoDB backend.
 * Currently the app runs in frontend-only mode using static JSON and LocalStorage.
 */
export const API_CONFIG = {
  baseUrl: 'http://localhost:5000/api',
  endpoints: {
    repairs: '/repairs',
    categories: '/categories',
    shops: '/shops',
    contact: '/contact',
    adminLogin: '/admin/login',
    adminRefresh: '/admin/refresh',
    adminLogout: '/admin/logout'
  }
} as const;
