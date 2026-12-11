import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const adminAuthGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const adminUser = sessionStorage.getItem('rbr_admin_user');
  if (adminUser) {
    return true;
  }

  return router.createUrlTree(['/admin/login']);
};
