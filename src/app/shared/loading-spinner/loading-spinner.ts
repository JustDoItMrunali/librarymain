import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  imports: [],
  templateUrl: './loading-spinner.html',
  styleUrl: './loading-spinner.css',
})
export class LoadingSpinner {
 @Input() title = 'Welcome to Library Management System';
  @Input() subtitle = 'Preparing your dashboard...';
}
