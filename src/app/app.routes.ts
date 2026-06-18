import { Routes } from '@angular/router';

export const routes: Routes = [
{
    path: 'home',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },
  {
    path: 'test',
    loadComponent: () =>
      import('./test/test').then(m => m.Test)
  },
   {
    path: 'ngrx-home',
    loadComponent: () =>
      import('./ngrx-home/ngrx-home')
        .then(m => m.NgrxHome)
  },
  {
    path: 'ngrx-test',
    loadComponent: () =>
      import('./ngrx-test/ngrx-test')
        .then(m => m.NgrxTest)
  }
];
