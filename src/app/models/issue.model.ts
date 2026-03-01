export interface IssueModel {
  id: number;
  bookId: number;
  userId: number;
  issueDate: string;
  dueDate: string;
  returnDate: string | null;
  status: 'issued' | 'overdue' | 'returned';
  renewalCount: number;
  maxRenewals: number;
  fineAmount: number;
  finePaid: boolean;
  issuedBy: string;
  returnedTo: string | null;

  // ✅ THESE TWO WERE MISSING — THIS IS THE BUG
  book?: {
    id: number;
    title: string;
    isbn: string;
  };

  user?: {
    id: number;
    username: string;
    fullName: string;
  };
}