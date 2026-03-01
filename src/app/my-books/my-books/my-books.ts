// import { Component, inject, OnInit } from '@angular/core';
// import { CommonModule, DatePipe } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Observable, filter, switchMap } from 'rxjs';

// import { BookService } from '../../books/book-service';
// import { FineService } from '../fine';
// import { AuthService } from '../../auth/auth-service';
// import { FineItem, FinesResponse } from '../../models/fine.model';
// import { IssueModel } from '../../models/issue.model';
// import { HighlightDirective } from '../../shared/highlight.directive';
// import { RoleDirective } from '../../shared/role.directive';

// @Component({
//   selector: 'app-my-books',
//   standalone: true,
//   imports: [
//     CommonModule,
//     DatePipe,
//     FormsModule,
//     HighlightDirective,
//     RoleDirective
//   ],
//   templateUrl: './my-books.html',
//   styleUrl: './my-books.css',
// })
// export class MyBooks implements OnInit {

//   private bookService = inject(BookService);
//   private fineService = inject(FineService);
//   private authService = inject(AuthService);

//   issuedBooks$!: Observable<IssueModel[]>;
//   finesMap = new Map<number, FineItem>();

//   ngOnInit(): void {
//     this.loadData();
//   }

//   loadData(): void {
//     this.issuedBooks$ = this.bookService.loadMyIssuedBooks();

//     this.authService.currentUser$
//       .pipe(
//         filter((user): user is NonNullable<typeof user> => !!user),
//         switchMap(user => this.fineService.getUserFines(user.id))
//       )
//       .subscribe((res: FinesResponse) => {
//         this.finesMap.clear();
//         res.issuesWithFines.forEach(item =>
//           this.finesMap.set(item.issueId, item)
//         );
//       });
//   }

//   getFineForIssue(issueId: number): number {
//     return this.finesMap.get(issueId)?.fineAmount ?? 0;
//   }

//   isFinePaid(issueId: number): boolean {
//     return this.finesMap.get(issueId)?.finePaid ?? false;
//   }

//   getStatus(item: IssueModel): string {
//     if (item.status === 'overdue') return 'error-badge';
//     if (item.status === 'issued') return 'warning-badge';
//     return 'success-badge';
//   }

//   onPayFine(issueId: number): void {
//     this.fineService.payFine(issueId).subscribe(() => {
//       alert('Payment Successful!');
//       this.loadData();
//     });
//   }

//   onReturn(issueId: number): void {
//     if (!confirm('Are you sure you want to return this book?')) return;

//     this.bookService.returnBookById(String(issueId)).subscribe({
//       next: (res) => {
//         alert(
//           res.message +
//           (res.hasFine ? `\nFine: $${res.fine}` : '')
//         );
//         this.loadData();
//       },
//       error: (err) =>
//         alert(err.error?.error || 'Return failed')
//     });
//   }

//   onRenew(issueId: number): void {
//     this.bookService.renewBookById(String(issueId)).subscribe({
//       next: (res) => {
//         alert(
//           `Renewed! New due date: ${new Date(res.newDueDate).toLocaleDateString()}`
//         );
//         this.loadData();
//       },
//       error: (err) =>
//         alert(err.error?.error || 'Renewal failed')
//     });
//   }
// }

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, filter, switchMap } from 'rxjs';
import { BookService } from '../../books/book-service';
import { FineService } from '../fine';
import { AuthService } from '../../auth/auth-service';
import { FineItem, FinesResponse } from '../../models/fine.model';
import { IssueModel } from '../../models/issue.model';
import { HighlightDirective } from '../../shared/highlight.directive';
import { RoleDirective } from '../../shared/role.directive';

@Component({
  selector: 'app-my-books',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    HighlightDirective,
    RoleDirective
  ],
  templateUrl: './my-books.html',
  styleUrl: './my-books.css',
})
export class MyBooks implements OnInit {

  private bookService = inject(BookService);
  private fineService = inject(FineService);
  private authService = inject(AuthService);

  issuedBooks$!: Observable<IssueModel[]>;
  finesMap = new Map<number, FineItem>();

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.issuedBooks$ = this.bookService.loadMyIssuedBooks();

    this.authService.currentUser$
      .pipe(
        filter((user): user is NonNullable<typeof user> => !!user),
        switchMap(user => this.fineService.getUserFines(user.id))
      )
      .subscribe((res: FinesResponse) => {
        this.finesMap.clear();
        res.issuesWithFines.forEach(item =>
          this.finesMap.set(item.issueId, item)
        );
      });
  }

  getFineForIssue(issueId: number): number {
    return this.finesMap.get(issueId)?.fineAmount ?? 0;
  }

  isFinePaid(issueId: number): boolean {
    return this.finesMap.get(issueId)?.finePaid ?? false;
  }

  getStatus(item: IssueModel): string {
    if (item.status === 'overdue') return 'error-badge';
    if (item.status === 'issued') return 'warning-badge';
    return 'success-badge';
  }

  onPayFine(issueId: number): void {
    this.fineService.payFine(issueId).subscribe(() => {
      alert('Payment Successful!');
      this.loadData();
    });
  }

  onReturn(issueId: number): void {
    if (!confirm('Are you sure you want to return this book?')) return;

    this.bookService.returnBookById(String(issueId)).subscribe({
      next: (res) => {
        alert(
          res.message +
          (res.hasFine ? `\nFine: $${res.fine}` : '')
        );
        this.loadData();
      },
      error: (err) =>
        alert(err.error?.error || 'Return failed')
    });
  }

  onRenew(issueId: number): void {
    this.bookService.renewBookById(String(issueId)).subscribe({
      next: (res) => {
        alert(
          `Renewed! New due date: ${new Date(res.newDueDate).toLocaleDateString()}`
        );
        this.loadData();
      },
      error: (err) =>
        alert(err.error?.error || 'Renewal failed')
    });
  }
}