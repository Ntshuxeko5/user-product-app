import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  {
    path: 'users',
    loadComponent: () =>
      import('./features/users/components/user-list/user-list')
        .then(m => m.UserListComponent)
  },
  {
    path: 'users/new',
    loadComponent: () =>
      import('./features/users/components/user-form/user-form')
        .then(m => m.UserFormComponent)
  },
  {
    path: 'users/:id/edit',
    loadComponent: () =>
      import('./features/users/components/user-form/user-form')
        .then(m => m.UserFormComponent)
  },
  {
    path: 'users/:id/products',
    loadComponent: () =>
      import('./features/products/components/product-list/product-list')
        .then(m => m.ProductListComponent)
  },
  {
    path: 'users/:id/products/new',
    loadComponent: () =>
      import('./features/products/components/product-form/product-form')
        .then(m => m.ProductFormComponent)
  },
  {
    path: 'users/:id/products/:productId/edit',
    loadComponent: () =>
      import('./features/products/components/product-form/product-form')
        .then(m => m.ProductFormComponent)
  },
  {
    path: 'not-found',
    loadComponent: () =>
      import('./shared/not-found/not-found')
        .then(m => m.NotFoundComponent)
  },
  { path: '**', redirectTo: 'not-found' }
];