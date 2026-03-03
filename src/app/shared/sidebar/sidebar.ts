import { Component, inject } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RoleDirective } from '../role.directive';

@Component({
  selector: 'app-sidebar',
  imports: [AsyncPipe,RouterLink,RouterLinkActive,RoleDirective,CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  public authService = inject(AuthService);
  private router = inject(Router);

  currentUser$ = this.authService.currentUser$;
}
