import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import User from '../../../models/user.model';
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

  deactivateUser(user: User): void {
    if (!confirm(`Deactivate user "${user.username}"?`)) return;

    this.http.delete(`${this.baseUrl}/${user.id}`)
      .subscribe(() => {
        this.loadUsers(); 
      });
  }

  activateUser(user: User): void {
    this.http.put(`${this.baseUrl}/${user.id}`, { isActive: true })
      .subscribe(() => {
        this.loadUsers(); 
      });
  }

  trackByUserId(index: number, user: User): number {
    return user.id;
  }
}