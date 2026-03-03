import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'daysUntil',
  standalone: true,
  pure: true // Card D requirement
})
export class DaysUntilPipe implements PipeTransform {
  transform(value: string | Date): string {
    if (!value) return '';
    
    const dueDate = new Date(value);
    const today = new Date();
    
    // Calculate difference in time
    const diffInTime = dueDate.getTime() - today.getTime();
    
    // Calculate difference in days
    const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24));

    if (diffInDays < 0) return `${Math.abs(diffInDays)} days overdue`;
    if (diffInDays === 0) return 'Due today';
    return `${diffInDays} days remaining`;
  }
}