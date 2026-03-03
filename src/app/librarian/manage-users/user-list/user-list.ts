import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import User from '../../../models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, TitleCasePipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {

  users$!: Observable<User[]>;
  private baseUrl = 'http://localhost:3001/api/users';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users$ = this.http.get<User[]>(this.baseUrl);
  }

  // ✅ DEACTIVATE USER
  deactivateUser(user: User): void {

    Swal.fire({
      title: 'Are you sure?',
      text: `Deactivate user "${user.username}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#5d4037',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, deactivate'
    }).then((result) => {

      if (result.isConfirmed) {

        this.http.delete(`${this.baseUrl}/${user.id}`)
          .subscribe({
            next: () => {

              Swal.fire({
                title: 'Deactivated!',
                text: 'User has been deactivated successfully.',
                icon: 'success',
                confirmButtonColor: '#5d4037'
              });

              this.loadUsers();
            },
            error: () => {
              Swal.fire(
                'Error',
                'Failed to deactivate user',
                'error'
              );
            }
          });

      }

    });
  }

  // ✅ ACTIVATE USER
  activateUser(user: User): void {

    Swal.fire({
      title: 'Activate user?',
      text: `Do you want to activate "${user.username}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#5d4037',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, activate'
    }).then((result) => {

      if (result.isConfirmed) {

        this.http.put(`${this.baseUrl}/${user.id}`, { isActive: true })
          .subscribe({
            next: () => {

              Swal.fire({
                title: 'Activated!',
                text: 'User has been activated successfully.',
                icon: 'success',
                confirmButtonColor: '#5d4037'
              });

              this.loadUsers();
            },
            error: () => {
              Swal.fire(
                'Error',
                'Failed to activate user',
                'error'
              );
            }
          });

      }

    });
  }

  trackByUserId(index: number, user: User): number {
    return user.id;
  }
}