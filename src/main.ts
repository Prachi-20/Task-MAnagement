import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { AllTasksComponent } from './app/all-tasks.component/all-tasks.component';
import { AppComponent } from './app/app-component/app-component';
import { CompletedTasksComponent } from './app/completed-tasks.component/completed-tasks.component';

const routes: Routes = [
  { path: '', component: AllTasksComponent },
  { path: 'completed', component: CompletedTasksComponent },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));
