import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe, CommonModule } from '@angular/common';
import { Observable, switchMap } from 'rxjs';
import { BookModel } from '../../models/book.model';
import { BookService } from '../book-service';
import { LoadingSpinner } from '../../shared/loading-spinner/loading-spinner';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink, AsyncPipe,LoadingSpinner],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book$!: Observable<BookModel>;

  ngOnInit(): void {
    this.book$ = this.route.paramMap.pipe(
      switchMap(params =>
        this.bookService.loadBooksById(params.get('id')!)
      )
    );
  }
}