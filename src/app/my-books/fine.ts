import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FinesResponse, PayFineResponse } from '../models/fine.model';

@Injectable({
  providedIn: 'root'
})
export class FineService {

  private baseUrl = 'http://localhost:3001/api/fines';

  constructor(private http: HttpClient) {}

  getMyFines(): Observable<FinesResponse> {
    return this.http.get<FinesResponse>(`${this.baseUrl}/user/me`);
  }

  getUserFines(userId: number): Observable<FinesResponse> {
    return this.http.get<FinesResponse>(`${this.baseUrl}/user/${userId}`);
  }

  payFine(issueId: number): Observable<PayFineResponse> {
    return this.http.post<PayFineResponse>(
      `${this.baseUrl}/${issueId}/pay`,
      {}
    );
  }
}