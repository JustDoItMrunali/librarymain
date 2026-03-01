import { Routes } from '@angular/router';

export const LIBRARIAN_ROUTES: Routes = [
    {
        path: 'add-book',
        loadComponent: () =>
            import('./manage-books/book-form/book-form').then(m => m.BookForm)
    },
    {
        path: 'view-issued',
        loadComponent: () => import('./manage-books/book-list-admin/book-list-admin').then(m => m.BookListAdmin)
    },
    {
        path: 'view-issued/:id',
        loadComponent: () => import('./manage-books/book-list-admin/book-list-admin').then(m => m.BookListAdmin)
    },
    {
  path: 'manage-users',
  loadComponent: () =>
    import('./manage-users/user-list/user-list')
      .then(m => m.UserList)
},
{
  path: 'admin-dashboard',
  loadComponent: () =>
    import('./dashboard/dashboard')
      .then(m => m.Dashboard)
}
];