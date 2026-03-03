import { Component, OnInit } from '@angular/core';
import { IssueModel } from '../../../models/issue.model';
import { IssueService } from '../../../my-books/issue';
import { Observable, Subject } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-issued',
  imports: [AsyncPipe,CommonModule],
  templateUrl: './view-issued.html',
  styleUrl: './view-issued.css',
})
export class ViewIssued implements OnInit{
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
