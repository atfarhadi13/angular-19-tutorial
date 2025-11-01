// src/app/app.routes.ts (standalone routing or imported into AppRoutingModule)
import { Routes } from '@angular/router';
import { canActivate, canActivateChild, canLoad } from './core/guards/auth.guard';
import { HomeComponent } from './home/home.component';
import { ForbiddenComponent } from './shared/forbidden.component';
import { LoginComponent } from './auth/login.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  // Simple protection (login required)
  { path: 'dashboard', canActivate: [canActivate], loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent) },

  // Role-protected area
  {
    path: 'admin',
    canActivate: [canActivate],
    canActivateChild: [canActivateChild],
    data: { roles: ['admin'] },
    children: [
      { path: '', loadComponent: () => import('./admin/admin-home.component').then(m => m.AdminHomeComponent) },
      { path: 'users', loadComponent: () => import('./admin/users/users.component').then(m => m.UsersComponent) },
    ],
  },

  // Lazy module + guard on load
  {
    path: 'reports',
    canLoad: [canLoad],
    data: { roles: ['analyst', 'admin'] },
    loadChildren: () => import('./reports/reports.routes').then(m => m.REPORTS_ROUTES),
  },

  { path: 'login', component: LoginComponent },
  { path: 'forbidden', component: ForbiddenComponent },
  { path: '**', redirectTo: '' },
];
