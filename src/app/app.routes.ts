// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { DynamicCrudComponent } from './components/dynamic-crud/dynamic-crud.component';

export const routes: Routes = [
  { path: '', component: DynamicCrudComponent }
];