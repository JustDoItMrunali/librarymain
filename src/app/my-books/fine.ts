import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  FinesResponse,
  PayFineResponse,
  FinePreview
} from '../models/fine.model';

@Injectable({
  providedIn: 'root'
})
export class FineService {

  private baseUrl = 'http://localhost:3001/api/fines';

  constructor(private http: HttpClient) {}

  getUserFines(userId: number): Observable<FinesResponse> {
    return this.http.get<FinesResponse>(`${this.baseUrl}/user/${userId}`);
  }

  payFine(issueId: number): Observable<PayFineResponse> {
    return this.http.post<PayFineResponse>(
      `${this.baseUrl}/${issueId}/pay`,
      {}
    );
  }

  payAllFines(userId: number): Observable<PayFineResponse> {
    return this.http.post<PayFineResponse>(
      `${this.baseUrl}/user/${userId}/pay-all`,
      {}
    );
  }

  previewFine(issueId: number): Observable<FinePreview> {
    return this.http.get<FinePreview>(
      `${this.baseUrl}/calculate/${issueId}`
    );
  }
}