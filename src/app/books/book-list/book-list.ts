// import { AsyncPipe, CommonModule } from '@angular/common';
// import { AfterViewInit, Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
// import { RouterModule } from '@angular/router';
// import { BookService } from '../book-service';
// import { debounceTime, distinctUntilChanged, fromEvent, map, Observable, Subject, takeUntil } from 'rxjs';
// import { BookModel } from '../../models/book.model';
// import { LoadingSpinner } from "../../shared/loading-spinner/loading-spinner";

// @Component({
//   selector: 'app-book-list',
//   standalone: true,
//   imports: [CommonModule, RouterModule, AsyncPipe, LoadingSpinner],
//   templateUrl: './book-list.html',
//   styleUrl: './book-list.css',
// })
// export class BookList implements OnInit, AfterViewInit, OnDestroy {
//   private bookService = inject(BookService);
//   private destroy$ = new Subject<void>(); // Card J: Clean up subscriptions

//   // Card E: Get reference to the search input
//   @ViewChild('searchInput') searchInput!: ElementRef;

//   book$!: Observable<BookModel[]>;
//   categories: string[] = [];

//  ngOnInit() {
//   this.book$ = this.bookService.books$;

//   this.bookService.loadBooks()
//     .pipe(takeUntil(this.destroy$))
//     .subscribe();

//   this.bookService.getCategories()
//     .pipe(takeUntil(this.destroy$))
//     .subscribe(list => this.categories = list);
// }

// ngAfterViewInit() {
//   this.searchInput.nativeElement.focus();

//   fromEvent(this.searchInput.nativeElement, 'input')
//     .pipe(
//       map((event: any) => event.target.value),
//       debounceTime(300),
//       distinctUntilChanged(),
//       takeUntil(this.destroy$)
//     )
//     .subscribe(query => {
//       this.bookService.searchByText(query).subscribe();
//     });
// }
//   onIssueBook(event: Event, book: BookModel) {
//     event.stopPropagation();
//     this.bookService.issueBook(book.id).pipe(takeUntil(this.destroy$)).subscribe({
//       next: (res) => {
//         alert(`Success! Book issued.`);
//         this.bookService.loadBooks().subscribe();
//       },
//       error: (err) => alert(err.error?.error || 'Issue failed')
//     });
//   }

//   onFilterChange(event: Event) {
//     const category = (event.target as HTMLSelectElement).value;
//     this.book$ = (category === 'all')
//       ? this.bookService.books$
//       : this.bookService.filterbyCategory(category);
//   }

//   // Card J: Best practice to prevent memory leaks
//   ngOnDestroy() {
//     this.destroy$.next();
//     this.destroy$.complete();
//   }

//   trackByBookId(index: number, book: BookModel): number {
//     return book.id;
//   }
// }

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

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AsyncPipe, LoadingSpinner],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit, AfterViewInit, OnDestroy {

  private bookService = inject(BookService);
  private destroy$ = new Subject<void>();

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  book$!: Observable<BookModel[]>;
  categories: string[] = [];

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
        this.bookService.searchByText(query).subscribe();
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

    this.bookService.issueBook(book.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          alert('Success! Book issued.');
          this.bookService.loadBooks().subscribe();
        },
        error: err => alert(err.error?.error || 'Issue failed')
      });
  }

  trackByBookId(index: number, book: BookModel): number {
    return book.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}