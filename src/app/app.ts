import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterOutlet,
  RoutesRecognized
} from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar';
import { FooterComponent } from './shared/components/footer/footer';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly title = signal('Repair Before Replace');
  protected readonly hideLayout = signal(this.isAdminPath());
  protected readonly isNavigating = signal(false);

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.updateHideLayout(this.router.url);

    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.isNavigating.set(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.isNavigating.set(false);
        if (event instanceof NavigationEnd) {
          this.updateHideLayout(event.urlAfterRedirects);
        }
      } else if (event instanceof RoutesRecognized) {
        this.updateHideLayout(event.url);
      }
    });
  }

  private isAdminPath(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return window.location.pathname.startsWith('/admin');
    }
    return false;
  }

  private updateHideLayout(currentUrl: string): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const routeDataHide = Boolean(route.snapshot.data['hideLayout']);
    const cleanUrl = (currentUrl || '').split('?')[0];
    const urlHide = cleanUrl.startsWith('/admin') || this.isAdminPath();
    this.hideLayout.set(routeDataHide || urlHide);
  }
}
