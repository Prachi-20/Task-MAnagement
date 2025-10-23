import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { TaskCardComponent } from '../task-card.component/task-card.component';
import { Task } from '../task.model';

@Component({
  selector: 'app-completed-tasks',
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './completed-tasks.component.html',
  styleUrl: './completed-tasks.component.css'
})
export class CompletedTasksComponent implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks().filter(t => t.status === 'Completed');
  }
}
