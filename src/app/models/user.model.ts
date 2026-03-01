// export default interface User {
//     id?: string;
//     username: string;
//     role: 'user' | 'librarian';
//     email: string;
//     isActive: boolean;
// }
export default interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;        // ✅ REQUIRED
  role: 'user' | 'librarian';
  phone?: string;
  address?: string;
  maxBooksAllowed: number;
  currentBooksCount: number;
  totalFines: number;
  paidFines: number;
  isActive: boolean;       // ✅ REQUIRED
  joinDate: string;
}