import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { TaskCardComponent } from '../task-card.component/task-card.component';
import { TaskFormComponent } from '../task-form-component/task-form-component';
import { Task } from '../task.model';

@Component({
  selector: 'app-all-tasks',
  imports: [CommonModule, TaskCardComponent, TaskFormComponent],
  templateUrl: './all-tasks.component.html',
  styleUrl: './all-tasks.component.css'
})
export class AllTasksComponent implements OnInit {
  tasks: Task[] = [];
  filterStatus: string = '';
  sortOrder: string = '';

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  addTask(task: Partial<Task>) {
    const newTask: Task = {
      id: Date.now(),
      title: task.title!,
      description: task.description || '',
      status: task.status as Task['status'] || 'Pending',
      dueDate: new Date(task.dueDate!),
    };
    this.taskService.addTask(newTask);
    this.loadTasks();
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

  get filteredTasks(): Task[] {
    let list = [...this.tasks];
    if (this.filterStatus) {
      list = list.filter(t => t.status === this.filterStatus);
    }
    if (this.sortOrder === 'asc') {
      list.sort((a, b) => +new Date(a.dueDate) - +new Date(b.dueDate));
    } else if (this.sortOrder === 'desc') {
      list.sort((a, b) => +new Date(b.dueDate) - +new Date(a.dueDate));
    }
    return list;
  }
}
