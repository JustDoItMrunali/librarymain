

import { AsyncPipe, CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { BookService } from '../book-service';
import {
  debounceTime,
  distinctUntilChanged,
  fromEvent,
  map,
  Observable,
  Subject,
  takeUntil
} from 'rxjs';
import { BookModel } from '../../models/book.model';
import { LoadingSpinner } from '../../shared/loading-spinner/loading-spinner';
import { BookCard } from '../book-card/book-card';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { AuthService } from '../../auth/auth-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AsyncPipe, LoadingSpinner,BookCard,ConfirmDialog],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit, AfterViewInit, OnDestroy {

  private bookService = inject(BookService);
  private destroy$ = new Subject<void>();
private authService = inject(AuthService);
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;
  book$!: Observable<BookModel[]>;
  categories: string[] = [];

  dialogMode: 'confirm' | 'success' | 'error' = 'confirm';
dialogMessage: string = '';
showBookConfirm = false;
selectedBook: BookModel | null = null;
successMessage:string = '';
  ngOnInit(): void {
    this.book$ = this.bookService.books$;
    this.bookService.loadBooks()
      .pipe(takeUntil(this.destroy$))
      .subscribe();
    this.bookService.getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => this.categories = list);
  }

ngAfterViewInit(): void {
  this.searchInput.nativeElement.focus();

  fromEvent(this.searchInput.nativeElement, 'input')
    .pipe(
      map((event: Event) => (event.target as HTMLInputElement).value),
      debounceTime(300), 
      distinctUntilChanged(), 
      takeUntil(this.destroy$)
    )
    .subscribe(query => {
      this.bookService.searchByText(query).pipe(takeUntil(this.destroy$)).subscribe();
    });
}

  onFilterChange(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;

    if (category === 'all') {
      this.bookService.loadBooks().subscribe();
    } else {
      this.bookService.filterbyCategory(category).subscribe(books => {
        this.bookService.setBooks(books);
      });
    }
  }





onIssueBook(event: Event, book: BookModel): void {
  event.stopPropagation();

  Swal.fire({
    title: 'Issue Book?',
    text: `Do you want to issue "${book.title}"?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#5d4037',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, Issue',
    cancelButtonText: 'Cancel'
  }).then((result) => {

    if (result.isConfirmed) {

      Swal.fire({
        title: 'Processing...',
        text: 'Issuing book...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      this.bookService.issueBook(book.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {

            Swal.fire({
              icon: 'success',
              title: 'Success!',
              text: 'Book issued successfully ✅',
              timer: 2000,
              showConfirmButton: false
            });

            this.bookService.loadBooks()
              .pipe(takeUntil(this.destroy$))
              .subscribe();
          },
          error: err => {
            Swal.fire({
              icon: 'error',
              title: 'Issue Failed',
              text: err.error?.error || 'Unable to issue book.'
            });
          }
        });
    }
  });
}
cancelIssue(): void {
  this.showBookConfirm = false;
  this.selectedBook = null;
}

  trackByBookId(index: number, book: BookModel): number {
    return book.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}