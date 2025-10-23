import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  @Input() task!: Task;
}
