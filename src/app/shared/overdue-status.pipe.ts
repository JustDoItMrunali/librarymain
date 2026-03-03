// src/app/shared/overdue-status.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';
import { IssueModel } from '../models/issue.model';

@Pipe({
  name: 'overdueStatus',
  standalone: true,
  pure: true
})
export class OverdueStatusPipe implements PipeTransform {
  transform(item: IssueModel): string {
    if (item.status === 'returned') return 'Returned';
    if (item.status === 'overdue') return 'Overdue';
    return 'Active';
  }
}