import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent {
  @Input() task: Partial<Task> = {};
  @Output() save = new EventEmitter<Partial<Task>>();

  submitForm() {
    if (this.task.title && this.task.dueDate) {
      this.save.emit(this.task);
      this.task = {};
    } else {
      alert('Title and Due Date are required!');
    }
  }
}
