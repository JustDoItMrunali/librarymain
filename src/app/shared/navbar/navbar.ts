import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoleDirective } from '../role.directive';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe, CommonModule, FormsModule, RouterLink, RouterModule,RoleDirective],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar  {
  public authService = inject(AuthService);
  private router = inject(Router);

  currentUser$ = this.authService.currentUser$;

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
