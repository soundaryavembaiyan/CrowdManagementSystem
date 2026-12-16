import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  {
    path: '', canActivate: [authGuard],
    loadComponent: () => import('./pages/shell/shell').then(m => m.ShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', loadComponent: () => import('./pages/overview/overview').then(m => m.OverviewComponent) },
      { path: 'entries', loadComponent: () => import('./pages/entries/entries').then(m => m.EntriesComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
