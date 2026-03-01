// src/app/books/books.routes.ts
import { Routes } from '@angular/router';

export const BOOK_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./book-list/book-list').then(m => m.BookList)
    },
    {
        path: ':id',
        loadComponent: () => import('./book-detail/book-detail').then(m => m.BookDetail)
    },
    // {
    //     path :'view-my-issued',
    //     loadComponent:() => import('../my-books/my-books/my-books').then(m=>m.MyBooks)
    // }
];