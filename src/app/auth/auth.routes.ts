import { Routes } from '@angular/router';
import { authGuard } from './guard/auth/auth-guard';

export const AUTH_ROUTES: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./login/login').then(m => m.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./register/register').then(m => m.Register)
    },
    {
  path: 'profile',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./profile/edit-profile/edit-profile').then(m => m.EditProfile)
}
];