import type { Routes } from '@angular/router';

export const __ENTITE___ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./__entite__-page.component').then((m) => m.__Entite__PageComponent),
  },
];
