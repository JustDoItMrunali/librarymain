import { Routes } from '@angular/router';
import { BookList } from '../books/book-list/book-list';
import { BookListAdmin } from './manage-books/book-list-admin/book-list-admin';

export const LIBRARIAN_ROUTES: Routes = [
    {
        path: 'add-book',
        loadComponent: () =>
            import('./manage-books/book-form/book-form').then(m => m.BookForm)
    },
    {
        path: 'view-issued',
        loadComponent: () => import('./manage-books/view-issued/view-issued').then(m => m.ViewIssued)
    },
    {
      path:'manage-books',
      loadComponent:()=> import('./manage-books/book-list-admin/book-list-admin').then(m=>BookListAdmin)
    },
    // {
    //     path: 'view-issued/:id',
    //     loadComponent: () => import('./manage-books/book-list-admin/book-list-admin').then(m => m.BookListAdmin)
    // },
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