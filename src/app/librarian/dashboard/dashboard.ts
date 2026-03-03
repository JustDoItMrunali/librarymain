import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Observable, map } from 'rxjs';
import { StatsService } from '../stats/stats-service';
import { OverdueReports } from '../../models/stats.model';
import { LoadingSpinner } from '../../shared/loading-spinner/loading-spinner';
import { RouterOutlet } from '@angular/router';

/* =======================
   DASHBOARD VIEW MODEL
   ======================= */
interface DashboardView {
  // 📚 Books
  totalBooks: number;
  uniqueTitles: number;
  availableBooks: number;
  issuedBooks: number;
  utilizationRate: number;

  // 👤 Users
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  usersWithBooks: number;

  // 🔄 Issues
  totalIssued: number;
  activeIssues: number;
  returnedIssues: number;
  overdueIssues: number;
  overdueRate: number;

  // 💰 Fines
  totalPaidFines: number;
  totalUnpaidFines: number;
  usersWithFines: number;
}

interface PopularBookView {
  title: string;
  issueCount: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, LoadingSpinner],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard implements OnInit {

  private statsService = inject(StatsService);

  // Sidebar state
  active:
    | 'books'
    | 'users'
    | 'issues'
    | 'fines'
    | 'overdue'
    | 'popular'
    | 'search' = 'books';

  stats$!: Observable<DashboardView>;
  overdue$!: Observable<OverdueReports[]>;
  popularLogic$!: Observable<PopularBookView[]>;

  ngOnInit(): void {

    /* =======================
       DASHBOARD OVERVIEW DATA
       ======================= */
    this.stats$ = this.statsService.getDashboardStats().pipe(
      map((res: any): DashboardView => ({
        // Books
        totalBooks: res.books.totalBooks,
        uniqueTitles: res.books.uniqueTitles,
        availableBooks: res.books.availableBooks,
        issuedBooks: res.books.issuedBooks,
        utilizationRate: Number(res.books.utilizationRate),

        // Users
        totalUsers: res.users.totalUsers,
        activeUsers: res.users.activeUsers,
        inactiveUsers: res.users.inactiveUsers,
        usersWithBooks: res.users.usersWithBooks,

        // Issues
        totalIssued: res.issues.totalIssued,
        activeIssues: res.issues.activeIssues,
        returnedIssues: res.issues.returnedIssues,
        overdueIssues: res.issues.overdueIssues,
        overdueRate: Number(res.issues.overdueRate),

        // Fines
        totalPaidFines: Number(res.fines.totalPaidFines),
        totalUnpaidFines: Number(res.fines.totalUnpaidFines),
        usersWithFines: res.fines.usersWithFines
      }))
    );

    /* =======================
       OVERDUE REPORTS
       ======================= */
    this.overdue$ = this.statsService.getOverdueReports().pipe(
      map((res: any) =>
        (res.overdueIssues ?? []).map((item: any) => ({
          ...item,
          fineAmount: Number(item.fineAmount ?? item.fine ?? 0)
        }))
      )
    );

    /* =======================
       LOGIC-BASED POPULAR BOOKS
       ======================= */
    this.popularLogic$ = this.overdue$.pipe(
      map(items => {
        const countMap = new Map<string, number>();

        items.forEach(item => {
          const title = item.book?.title;
          if (!title) return;
          countMap.set(title, (countMap.get(title) || 0) + 1);
        });

        return Array.from(countMap.entries()).map(
          ([title, issueCount]) => ({ title, issueCount })
        );
      })
    );
  }
}