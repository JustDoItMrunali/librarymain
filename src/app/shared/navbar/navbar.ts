import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoleDirective } from '../role.directive';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe, CommonModule, FormsModule, RouterLink, RouterModule,RoleDirective,ConfirmDialog],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar  {
   private authService = inject(AuthService);
   private router = inject(Router);
showLogoutConfirm = false;
  currentUser$ = this.authService.currentUser$;
  message='';

 onLogout() {
  this.authService.logout();
    this.showLogoutConfirm = false;
    this.router.navigate(['/auth/login']); 
}
}
