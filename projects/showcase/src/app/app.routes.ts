import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'colors' },
  // Foundations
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
  // Components
  {
    path: 'buttons',
    title: 'Buttons — Saffron Kiln Kit',
    loadComponent: () => import('./pages/buttons/buttons.component').then((m) => m.ButtonsComponent),
  },
  {
    path: 'badges',
    title: 'Badges — Saffron Kiln Kit',
    loadComponent: () => import('./pages/badges/badges.component').then((m) => m.BadgesComponent),
  },
  {
    path: 'cards',
    title: 'Cards — Saffron Kiln Kit',
    loadComponent: () => import('./pages/cards/cards.component').then((m) => m.CardsComponent),
  },
  {
    path: 'forms',
    title: 'Input field — Saffron Kiln Kit',
    loadComponent: () => import('./pages/forms/forms.component').then((m) => m.FormsComponent),
  },
  { path: '**', redirectTo: 'colors' },
];
