import { Routes } from '@angular/router';
import { adminAuthGuard } from './core/guards/admin-auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: "Repair Before Replace — Don't Replace It. Repair It.",
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent)
  },
  {
    path: 'repairs',
    title: 'Explore Repairs — Repair Before Replace',
    loadComponent: () => import('./pages/repairs/repairs').then((m) => m.RepairsComponent)
  },
  {
    path: 'repairs/:id',
    title: 'Repair Guide Details — Repair Before Replace',
    loadComponent: () =>
      import('./pages/repair-details/repair-details').then((m) => m.RepairDetailsComponent)
  },
  {
    path: 'repair-shops',
    title: 'Find Repair Shops — Repair Before Replace',
    loadComponent: () =>
      import('./pages/repair-shops/repair-shops').then((m) => m.RepairShopsComponent)
  },
  {
    path: 'repair-shops/:id',
    title: 'Repair Shop Details — Repair Before Replace',
    loadComponent: () =>
      import('./pages/shop-details/shop-details').then((m) => m.ShopDetailsComponent)
  },
  {
    path: 'cost-estimator',
    title: 'Cost Estimator — Repair Before Replace',
    loadComponent: () =>
      import('./pages/cost-estimator/cost-estimator').then((m) => m.CostEstimatorComponent)
  },
  {
    path: 'recycling',
    title: 'Recycling Guide — Repair Before Replace',
    loadComponent: () =>
      import('./pages/recycling/recycling').then((m) => m.RecyclingComponent)
  },
  {
    path: 'about',
    title: 'About Us — Repair Before Replace',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent)
  },
  {
    path: 'contact',
    title: 'Contact Us — Repair Before Replace',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent)
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy — Repair Before Replace',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicyComponent)
  },
  {
    path: 'terms-and-conditions',
    title: 'Terms & Conditions — Repair Before Replace',
    loadComponent: () => import('./pages/terms/terms').then((m) => m.TermsComponent)
  },
  {
    path: 'admin/login',
    title: 'Admin Login — Repair Before Replace',
    data: { hideLayout: true },
    loadComponent: () =>
      import('./admin/login/login').then((m) => m.LoginComponent)
  },
  {
    path: 'admin',
    canActivate: [adminAuthGuard],
    data: { hideLayout: true },
    loadComponent: () =>
      import('./admin/dashboard/dashboard').then((m) => m.DashboardComponent),
    children: [
      {
        path: '',
        title: 'Admin Dashboard — Repair Before Replace',
        data: { hideLayout: true },
        loadComponent: () =>
          import('./admin/overview/overview').then((m) => m.OverviewComponent)
      },
      {
        path: 'guides',
        title: 'Manage Guides — Admin Dashboard',
        data: { hideLayout: true },
        loadComponent: () =>
          import('./admin/guides/guides').then((m) => m.AdminGuidesComponent)
      },
      {
        path: 'shops',
        title: 'Manage Shops — Admin Dashboard',
        data: { hideLayout: true },
        loadComponent: () =>
          import('./admin/shops/shops').then((m) => m.AdminShopsComponent)
      },
      {
        path: 'messages',
        title: 'Messages & Estimates — Admin Dashboard',
        data: { hideLayout: true },
        loadComponent: () =>
          import('./admin/messages/messages').then((m) => m.AdminMessagesComponent)
      }
    ]
  },
  {
    path: '**',
    title: '404 Not Found — Repair Before Replace',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((m) => m.NotFoundComponent)
  }
];
