import { Routes } from '@angular/router';
import { ApplicationForm } from './pages/application-form/application-form';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
 {
    path: 'view',
    component: Dashboard
  },
  {
    path: 'apply',
    component: ApplicationForm
  },
  {
    path: '',
    redirectTo: 'view',
    pathMatch: 'full'
  }
];
