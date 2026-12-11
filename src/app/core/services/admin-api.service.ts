import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { API_CONFIG } from '../constants/api.constants';

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  stats?: T;
}

@Injectable({
  providedIn: 'root'
})
export class AdminApiService {
  private readonly router = inject(Router);

  async request<T>(path: string, options: RequestInit = {}, retryOnAuth = true): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    let response: Response;
    try {
      response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
        ...options,
        credentials: 'include',
        signal: options.signal ?? controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      });
    } finally {
      clearTimeout(timer);
    }

    if (response.status === 401 && retryOnAuth) {
      const refreshed = await this.tryRefresh();
      if (refreshed) {
        return this.request<T>(path, options, false);
      }
      sessionStorage.removeItem('rbr_admin_user');
      await this.router.navigate(['/admin/login']);
      throw new Error('Session expired. Please sign in again.');
    }

    const payload = (await response.json().catch(() => ({}))) as ApiResponse<T>;
    if (!response.ok || payload.success === false) {
      throw new Error(payload.message || `Request failed (${response.status})`);
    }
    return payload;
  }

  private async tryRefresh(): Promise<boolean> {
    try {
      const res = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.adminRefresh}`, {
        method: 'POST',
        credentials: 'include'
      });
      return res.ok;
    } catch {
      return false;
    }
  }
}
