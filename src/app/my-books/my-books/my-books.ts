import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subject, filter, switchMap, takeUntil, map } from 'rxjs';
import { BookService } from '../../books/book-service';
import { FineService } from '../fine';
import { AuthService } from '../../auth/auth-service';
import { FineItem, FinesResponse } from '../../models/fine.model';
import { IssueModel } from '../../models/issue.model';
import { HighlightDirective } from '../../shared/highlight.directive';
import { RoleDirective } from '../../shared/role.directive';
import { OverdueStatusPipe } from '../../shared/overdue-status.pipe';
import { DaysUntilPipe } from '../../shared/days-until.pipe';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
@Component({
  selector: 'app-my-books',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    HighlightDirective,
    RoleDirective,
    DaysUntilPipe,
    OverdueStatusPipe,
    ConfirmDialog
    
  ],
  templateUrl: './my-books.html',
  styleUrl: './my-books.css',
})
export class MyBooks implements OnInit, OnDestroy {

  private bookService = inject(BookService);
  private fineService = inject(FineService);
  private authService = inject(AuthService);

  private destroy$ = new Subject<void>();

  issuedBooks$!: Observable<IssueModel[]>;
  finesMap = new Map<number, FineItem>();
  fineData?: FinesResponse;

  showDialog = false;
dialogMessage = '';
dialogMode: 'confirm' | 'success' | 'error' = 'confirm';
pendingAction: (() => void) | null = null;

  ngOnInit(): void {
    this.loadData();

    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (user) this.loadFines(user.id);
      });
  }

  // ✅ SORTING LOGIC ADDED HERE
  loadData(): void {
    this.issuedBooks$ = this.bookService.loadMyIssuedBooks().pipe(
      map(issues =>
        issues.sort((a, b) => {

          // Active books first
          if (a.status !== 'returned' && b.status === 'returned') return -1;
          if (a.status === 'returned' && b.status !== 'returned') return 1;

          // Within same category sort by nearest due date
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        })
      )
    );

    this.authService.currentUser$
      .pipe(
        filter((user): user is NonNullable<typeof user> => !!user),
        switchMap(user => this.fineService.getUserFines(user.id)),
        takeUntil(this.destroy$)
      )
      .subscribe((res: FinesResponse) => {
        this.finesMap.clear();
        this.fineData = res;
        res.issuesWithFines.forEach(item =>
          this.finesMap.set(item.issueId, item)
        );
      });
  }

  loadFines(userId: number) {
    this.fineService.getUserFines(userId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => this.fineData = data);
  }

 onPayFine(issueId: number): void {
  this.dialogMode = 'confirm';
  this.dialogMessage = 'Do you want to pay this fine?';
  this.showDialog = true;

  this.pendingAction = () => {
    this.fineService.payFine(issueId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
       next: () => {
  this.dialogMode = 'success';
  this.dialogMessage = 'Fine paid successfully!';
  const user = this.authService.getCurrentUserValue();
  if (user) this.loadFines(user.id);

  setTimeout(() => {
    this.showDialog = false;
  }, 2000);
},
        error: () => {
          this.dialogMode = 'error';
          this.dialogMessage = 'Payment failed';
        }
      });
  };
}
  getStatus(item: IssueModel): string {
    if (item.status === 'overdue') return 'error-badge';
    if (item.status === 'issued') return 'warning-badge';
    return 'success-badge';
  }

 onReturn(issueId: number): void {
  this.dialogMode = 'confirm';
  this.dialogMessage = 'Are you sure you want to return this book?';
  this.showDialog = true;

  this.pendingAction = () => {
    this.bookService.returnBookById(String(issueId))
      .pipe(takeUntil(this.destroy$))
      .subscribe({
       next: (res) => {
  this.dialogMode = 'success';
  this.dialogMessage = res.message +
    (res.hasFine ? ` Fine: $${res.fine}` : '');
  this.loadData();
  setTimeout(() => {
    this.showDialog = false;
  }, 2000);
},
        error: (err) => {
          this.dialogMode = 'error';
          this.dialogMessage = err.error?.error || 'Return failed';
        }
      });
  };
}

onRenew(issueId: number): void {
  this.bookService.renewBookById(String(issueId))
    .pipe(takeUntil(this.destroy$))
    .subscribe({
     next: (res) => {
  this.dialogMode = 'success';
  this.dialogMessage =
    `Renewed! New due date: ${new Date(res.newDueDate).toLocaleDateString()}`;
  this.showDialog = true;
  this.loadData();

  setTimeout(() => {
    this.showDialog = false;
  }, 2000);
},
      error: (err) => {
        this.dialogMode = 'error';
        this.dialogMessage = err.error?.error || 'Renewal failed';
        this.showDialog = true;
      }
    });
}

onDialogConfirm(): void {
  if (this.pendingAction) {
    this.pendingAction();
    this.pendingAction = null;
  } else {
    this.showDialog = false;
  }
}

onDialogCancel(): void {
  this.showDialog = false;
  this.pendingAction = null;
}

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}