import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { API_CONFIG } from '../../core/constants/api.constants';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  isSidebarOpen = false;

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  async signOut(event: Event): Promise<void> {
    event.preventDefault();
    this.closeSidebar();
    if (isPlatformBrowser(this.platformId)) {
      try {
        await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.adminLogout}`, {
          method: 'POST',
          credentials: 'include'
        });
      } catch {
        // Ignore network errors on logout
      }
      sessionStorage.removeItem('rbr_admin_user');
    }
    this.router.navigate(['/admin/login']);
  }
}
