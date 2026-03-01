import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { DashboardStats, OverdueReports, PopularBook } from '../../models/stats.model';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private baseUrl = 'http://localhost:3001/api/stats';

  constructor(private http: HttpClient) {}

 getDashboardStats(): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/dashboard`).pipe(
    tap(res => console.log('DASHBOARD API RESPONSE 👉', res))
  );
}

  getOverdueReports(): Observable<OverdueReports[]> {
    // FIXED: API returns array directly. No .pipe(map) needed.
    return this.http.get<OverdueReports[]>(`${this.baseUrl}/reports/overdue`);
  }

  getPopularBooks(): Observable<PopularBook[]> {
    // FIXED: API returns array directly. No .pipe(map) needed.
    return this.http.get<PopularBook[]>(`${this.baseUrl}/reports/popular`);
  }
}