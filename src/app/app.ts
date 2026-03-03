import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Navbar } from "./shared/navbar/navbar";
import { Sidebar } from './shared/sidebar/sidebar';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth/auth-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Sidebar,RouterOutlet,RouterLink,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    public authService = inject(AuthService);
  private router = inject(Router);

  currentUser$ = this.authService.currentUser$;
  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

}
