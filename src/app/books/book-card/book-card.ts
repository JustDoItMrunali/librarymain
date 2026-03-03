import { CommonModule, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BookModel } from '../../models/book.model';

@Component({
  selector: 'app-book-card',
  imports: [CommonModule,RouterModule,TitleCasePipe],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookCard {
@Input() book!: BookModel;

@Output() borrowClicked = new EventEmitter<{
  event: Event;
  book: BookModel;
}>();

onIssue(event: Event): void {
  this.borrowClicked.emit({
    event,
    book: this.book
  });
}
  
}
