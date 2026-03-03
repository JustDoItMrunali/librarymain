import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { IssueModel } from '../models/issue.model';

@Injectable({
  providedIn: 'root'
})
export class IssueService {

  private baseUrl = 'http://localhost:3001/api/issues';

  constructor(private http: HttpClient) {}

  getAllIssues(): Observable<IssueModel[]> {
    return this.http.get<IssueModel[]>(this.baseUrl).pipe(
      tap(data => console.log('ALL ISSUES:', data))
    );
  }

  getUserIssues(): Observable<IssueModel[]> {
    return this.http.get<IssueModel[]>(this.baseUrl);
  }

  borrowBook(bookId: number): Observable<any> {
    return this.http.post(this.baseUrl, { bookId });
  }

  returnBook(issueId: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${issueId}/return`, {});
  }

  renewBook(issueId: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${issueId}/renew`, {});
  }
}