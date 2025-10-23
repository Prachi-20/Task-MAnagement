import { Routes } from '@angular/router';
import { AllTasksComponent } from './all-tasks.component/all-tasks.component';
import { CompletedTasksComponent } from './completed-tasks.component/completed-tasks.component';

export const routes: Routes = [
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'tasks', component: AllTasksComponent },
    { path: 'tasks/completed', component: CompletedTasksComponent },
];
