import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-welcome-loader',
  standalone: true,
  imports: [LoadingSpinner],
  template: `
    <app-loading-spinner
      title="Welcome to the Library"
      subtitle="Setting things up for you..."
    />
  `
})
export class WelcomeLoader implements OnInit {

  private router = inject(Router);

  ngOnInit(): void {
    setTimeout(() => {
      this.router.navigateByUrl('/books');
    }, 1500); 
  }
}