import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-summary',
  imports: [CommonModule],
  templateUrl: './task-summary.component.html',
  styleUrls: ['./task-summary.component.css']
})
export class TaskSummaryComponent {
  @Input() tasks: Task[] = [];

  getCount(status: Task['status']) {
    return this.tasks.filter(t => t.status === status).length;
  }
}
