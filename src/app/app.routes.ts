import { Routes } from '@angular/router';
import { authGuard } from './auth/guard/auth/auth-guard';
import { librarianGuard } from './auth/guard/librarian/librarian-guard';
import { MyBooks } from './my-books/my-books/my-books';
import { Dashboard } from './librarian/dashboard/dashboard';

export const routes: Routes = [
    { path: '', redirectTo: 'books', pathMatch: 'full' },
    {
        path: 'books',
        loadChildren: () => import('./books/books.routes').then(m => m.BOOK_ROUTES)
    },
    {
        path: 'auth',
        // children: [
        //     {
        //         path: 'login',
        //         loadComponent: () => import('./auth/login/login').then(m => m.Login)
        //     },
            
        // ]
        loadChildren: ()=> import('./auth/auth.routes').then(m=>m.AUTH_ROUTES)
    },
    {
        path: 'librarian',
        canActivate: [authGuard, librarianGuard], // Both run in order
        loadChildren: () => import('./librarian/librarian.routes').then(m => m.LIBRARIAN_ROUTES)
    },
    {
        path:'view-issued',
        canActivate:[authGuard],
        component:MyBooks
    },
   {
  path: 'welcome',
  loadComponent: () =>
    import('./shared/welcome-loader/welcome-loader')
      .then(m => m.WelcomeLoader)
},
    { path: '**', redirectTo: 'books' }
];
