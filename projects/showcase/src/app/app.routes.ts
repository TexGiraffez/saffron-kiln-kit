import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'colors' },
  {
    path: 'colors',
    title: 'Colors — Saffron Kiln Kit',
    loadComponent: () => import('./pages/colors/colors.component').then((m) => m.ColorsComponent),
  },
  {
    path: 'typography',
    title: 'Typography — Saffron Kiln Kit',
    loadComponent: () =>
      import('./pages/typography/typography.component').then((m) => m.TypographyComponent),
  },
  {
    path: 'foundations',
    title: 'Foundations — Saffron Kiln Kit',
    loadComponent: () =>
      import('./pages/foundations/foundations.component').then((m) => m.FoundationsComponent),
  },
  { path: '**', redirectTo: 'colors' },
];
