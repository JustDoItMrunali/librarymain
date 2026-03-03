import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule, AsyncPipe } from '@angular/common';
import { BookService } from '../../../books/book-service';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { BookModel } from '../../../models/book.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-list-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ReactiveFormsModule, AsyncPipe],
  templateUrl: './book-list-admin.html',
  styleUrl: './book-list-admin.css',
})
export class BookListAdmin implements OnInit {

  private bookService = inject(BookService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  books$: Observable<BookModel[]> = this.bookService.books$;
  bookForm: FormGroup;
  bookId: string | null = null;
  isEditMode = false;
  isModalOpen = false;

  constructor() {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required]],
      body: ['', [Validators.required]],
      category: ['', [Validators.required]],
      isbn: ['', [Validators.required]],
      publishedYear: [new Date().getFullYear(), [Validators.required]],
      totalCopies: [1, [Validators.required, Validators.min(1)]],
      coverImage: ['']
    });
  }

  ngOnInit(): void {
    this.bookService.loadBooks().subscribe();
  }

  onAdd(): void {
    this.isEditMode = false;
    this.bookId = null;
    this.bookForm.reset({
      publishedYear: new Date().getFullYear(),
      totalCopies: 1
    });
    this.isModalOpen = true;
  }

  onEdit(book: BookModel): void {
    this.isEditMode = true;
    this.bookId = book.id?.toString() || null;
    this.bookForm.patchValue(book);
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.bookForm.reset();
  }

  // ✅ EDIT + CREATE WITH SWEETALERT
  onSubmit(): void {

    if (this.bookForm.invalid) return;

    const bookData = this.bookForm.value;

    if (this.isEditMode && this.bookId) {

      Swal.fire({
        title: 'Are you sure?',
        text: 'Do you want to update this book?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#5d4037',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, update it!'
      }).then((result) => {

        if (result.isConfirmed) {

          this.bookService.updateBook(this.bookId!, bookData).subscribe({
            next: () => {

              Swal.fire({
                title: 'Updated!',
                text: 'Book updated successfully.',
                icon: 'success',
                confirmButtonColor: '#5d4037'
              });

              this.bookService.refresh();
              this.closeModal();
            },
            error: (err) => {
              Swal.fire(
                'Error',
                err.error?.error || 'Update failed',
                'error'
              );
            }
          });

        }

      });

    } else {

      this.bookService.createBook(bookData).subscribe({
        next: () => {
          Swal.fire({
            title: 'Added!',
            text: 'Book added successfully.',
            icon: 'success',
            confirmButtonColor: '#5d4037'
          });

          this.bookService.refresh();
          this.closeModal();
        },
        error: () => {
          Swal.fire('Error', 'Creation failed', 'error');
        }
      });
    }
  }

  // ✅ DELETE WITH SWEETALERT
  onDelete(id: string | number): void {

    Swal.fire({
      title: 'Are you sure?',
      text: 'This book will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#5d4037',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {

      if (result.isConfirmed) {

        this.bookService.deleteBook(id.toString()).subscribe({
          next: () => {

            Swal.fire({
              title: 'Deleted!',
              text: 'The book has been deleted successfully.',
              icon: 'success',
              confirmButtonColor: '#5d4037'
            });

            this.bookService.refresh();
          },
          error: (err) => {
            Swal.fire(
              'Error',
              err.error?.error || 'Delete failed',
              'error'
            );
          }
        });

      }

    });
  }

}