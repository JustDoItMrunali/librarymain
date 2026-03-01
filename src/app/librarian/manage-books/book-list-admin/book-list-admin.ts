import { Component, inject, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { IssueModel } from '../../../models/issue.model';
import { IssueService } from '../../../my-books/issue';
@Component({
  selector: 'app-book-list-admin',
  imports: [CommonModule],
  templateUrl: './book-list-admin.html',
  styleUrl: './book-list-admin.css',
})
export class BookListAdmin implements OnInit {
    issues$!: Observable<IssueModel[]>;

    private destroy$ = new Subject<void>();

  constructor(private issueService: IssueService) {}



  ngOnInit(): void {
    this.issues$ = this.issueService.getAllIssues();
  }

  getStatusClass(issue: IssueModel): string {
    switch (issue.status) {
      case 'overdue':
        return 'badge overdue';
      case 'returned':
        return 'badge returned';
      default:
        return 'badge issued';
    }
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByIssueId(index: number, issue: IssueModel): number {
    return issue.id;
  }

  
}
