import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  authService = inject(AuthService);
  router = inject(Router);
  //match the backend server
  loginObj = {
    username: '',
    password: ''
  }

  onLogin() {
  this.authService.login(this.loginObj).subscribe({
    next: (res) => {
      localStorage.setItem('token', res.token);
      localStorage.setItem('currentUser', JSON.stringify(res.user));

      if (res.user.role === 'librarian') {
        this.router.navigateByUrl('/librarian/admin-dashboard');
      } else {
        this.router.navigateByUrl('/welcome');
      }
    },
    error: (err) => {
      alert("Login Failed: " + (err.error.message || "Invalid Credentials"));
    }
  });
}
}
