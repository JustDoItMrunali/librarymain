import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth-service';
import { Observable, tap } from 'rxjs';
import { FineService } from '../../../my-books/fine';
import { FinesResponse } from '../../../models/fine.model';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css',
})
export class EditProfile {

  private authService = inject(AuthService);
  profile$!: Observable<any>;
  isEditMode = false;
  private fineService = inject(FineService);
fines$!: Observable<FinesResponse>;

  editModel = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  constructor() {
    this.loadProfile();
  }

  loadProfile(): void {
this.profile$ = this.authService.getProfile().pipe(
  tap(profile => {
    if (profile?.id) {
      this.fines$ = this.fineService.getUserFines(profile.id);
    }
  })
);  }

  enableEdit(profile: any): void {
    this.editModel = {
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone || '',
      password: '',
      confirmPassword: ''
    };
    this.isEditMode = true;
  }

  saveProfile(): void {
    if (
      this.editModel.password &&
      this.editModel.password !== this.editModel.confirmPassword
    ) {
      alert('Passwords do not match');
      return;
    }

    const { confirmPassword, ...payload } = this.editModel;

    this.authService.updateProfile(payload).subscribe({
      next: () => {
        alert('Profile updated successfully');
        this.isEditMode = false;
        this.loadProfile();
      },
      error: (err) =>
        alert(err.error?.message || 'Update failed')
    });
  }
}