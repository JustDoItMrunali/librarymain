// import { HttpClient, HttpParams } from '@angular/common/http';
// import { inject, Injectable } from '@angular/core';
// import { BehaviorSubject, catchError, Observable, retry, tap, throwError } from 'rxjs';
// import { BookModel } from '../models/book.model';
// import { IssueModel } from '../models/issue.model';

// @Injectable({
//   providedIn: 'root',
// })
// export class BookService {
//   private booksSubject = new BehaviorSubject<any[]>([]);
//   books$ = this.booksSubject.asObservable();
//   private baseUrl = 'http://localhost:3001/books';  /**Method to fetch book */
//   private http = inject(HttpClient);


//   loadBooks(): Observable<BookModel[]> {
//     return this.http.get<BookModel[]>(`http://localhost:3001/api/books/detailed`).pipe(
//       tap(
//         (books) => {
//           console.log("Books", books);
//           this.booksSubject.next([...books]);
//         }
//       )
//     );
//   }


//   loadBooksById(id: string): Observable<BookModel[]> {
//     return this.http.get<BookModel[]>(`http://localhost:3001/api/books/detailed/${id}`).pipe(
//       tap(
//         (book) => {
//           console.log("Books", book);
//           this.booksSubject.next([book]);
//         }
//       )
//     );
//   }
//   createBook(bookData: any): Observable<any> {
//     return this.http.post('http://localhost:3001/api/books/create', bookData);
//   }

//   refresh() {
//     this.loadBooks().subscribe({ error: () => this.booksSubject.next([]) });
//   }


//   createBook(bookData: any): Observable<any> {
//     return this.http.post('http://localhost:3001/api/books/create', bookData);
//   }

//   issueBook(bookId: number): Observable<any> {
//     const url = 'http://localhost:3001/api/issues';
//     const body = { bookId }; // The backend extracts this from req.body
//     return this.http.post(url, body);
//   }

//   private rootApiUrl = 'http://localhost:3001/api';

//   loadMyIssuedBooks(): Observable<any> {
//     const url = `${this.rootApiUrl}/issues`;

//     return this.http.get<any[]>(url).pipe(
//       tap((issuedData) => {
//         // If your UI uses the async pipe on book$, update the subject here
//         // We map the data to match the "BookModel" structure if necessary
//         const mappedBooks = issuedData.map(item => item.book);
//         this.booksSubject.next(mappedBooks);
//       })
//     );
//   }


//  searchByText(searchText: string): Observable<BookModel[]> {
//   if (!searchText.trim()) {
//     return this.loadBooks();
//   }

//   const params = new HttpParams().set('q', searchText.trim());

//   return this.http
//     .get<BookModel[]>('http://localhost:3001/api/books/search', { params })
//     .pipe(
//       tap(books => {
//         this.booksSubject.next([...books]);
//       })
//     );
// }

//   filterbyCategory(filterCategory: string): Observable<BookModel[]> {
//     const url = `http://localhost:3001/api/books/category/${filterCategory}`;
//     return this.http.get<BookModel[]>(url);
//   }

//   getCategories(): Observable<string[]> {
//     return this.http.get<string[]>('http://localhost:3001/api/books/categories/list');
//   }

//   returnBookById(id: string): Observable<any> {
//     const url = `${this.rootApiUrl}/issues/${id}/return`;
//     return this.http.put<any>(url, {});
//   }

//   renewBookById(id: string): Observable<any> {
//     const url = `${this.rootApiUrl}/issues/${id}/renew`;
//     return this.http.put<any>(url, {});
//   }




// }

import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { BookModel } from '../models/book.model';
import { IssueModel } from '../models/issue.model';

@Injectable({
  providedIn: 'root',
})
export class BookService {

  private http = inject(HttpClient);

  private booksSubject = new BehaviorSubject<BookModel[]>([]);
  books$ = this.booksSubject.asObservable();

  private apiUrl = 'http://localhost:3001/api';

  setBooks(books: BookModel[]): void {
    this.booksSubject.next([...books]);
  }

  loadBooks(): Observable<BookModel[]> {
    return this.http
      .get<BookModel[]>(`${this.apiUrl}/books/detailed`)
      .pipe(
        tap(books => this.booksSubject.next([...books]))
      );
  }

  loadBooksById(id: string): Observable<BookModel> {
    return this.http
      .get<BookModel>(`${this.apiUrl}/books/detailed/${id}`);
  }

  searchByText(searchText: string): Observable<BookModel[]> {
    if (!searchText.trim()) {
      return this.loadBooks();
    }

    const params = new HttpParams().set('q', searchText.trim());

    return this.http
      .get<BookModel[]>(`${this.apiUrl}/books/search`, { params })
      .pipe(
        tap(books => this.booksSubject.next([...books]))
      );
  }

  filterbyCategory(category: string): Observable<BookModel[]> {
    return this.http
      .get<BookModel[]>(`${this.apiUrl}/books/category/${category}`);
  }

  getCategories(): Observable<string[]> {
    return this.http
      .get<string[]>(`${this.apiUrl}/books/categories/list`);
  }
  
    refresh() {
    this.loadBooks().subscribe({ error: () => this.booksSubject.next([]) });
  }
 issueBook(bookId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/issues`, { bookId });
  }
  private rootApiUrl = 'http://localhost:3001/api';

   loadMyIssuedBooks(): Observable<IssueModel[]> {
  return this.http.get<IssueModel[]>(`${this.rootApiUrl}/issues`);
}

  returnBookById(issueId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/issues/${issueId}/return`, {});
  }


  //Admin section
  createBook(bookData: any): Observable<any> {
    return this.http.post('http://localhost:3001/api/books/create', bookData);
  }

  updateBook(bookId:string|number, bookData:BookModel):Observable<BookModel>{
    return this.http.put<BookModel>(`http://localhost:3001/api/books/${bookId}/update`,bookData)
  }

  deleteBook(bookId:string):Observable<BookModel>{
    return this.http.delete<BookModel>(`http://localhost:3001/api/books/${bookId}/delete`)
  }

  renewBookById(issueId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/issues/${issueId}/renew`, {});
  }
}
