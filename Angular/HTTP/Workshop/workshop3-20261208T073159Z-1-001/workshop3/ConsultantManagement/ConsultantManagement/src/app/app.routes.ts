import { Routes } from '@angular/router';
import { ConsultantListComponent } from './Consultant/Components/consultant-list/consultant-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'consultants', pathMatch: 'full' },
  { path: 'consultants', component: ConsultantListComponent },
  { path: '**', redirectTo: 'consultants' }
];
