export interface DashboardStats {
  totalBooks: number;
  totalUsers: number;
  totalIssues: number;
  totalFines: number;
}

export interface OverdueReports {
  issueId: number;   
  user: {
    username: string;
    fullName: string;
  };
  book: {
    title: string;
    isbn: string;
  };
  dueDate: string;
  fineAmount: number;
}

export interface PopularBook {
  bookId: number;
  title: string;
  issueCount: number;
}

export interface OverdueApiResponse {
  summary: {
    totalOverdue: number;
    totalFinesAccrued: string;
    unpaidFinesCount: number;
  };
  overdueIssues: OverdueReports[];
}