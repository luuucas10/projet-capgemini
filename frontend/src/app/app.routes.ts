import { Routes } from '@angular/router';
import { Formulaire } from './components/formulaire/formulaire';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'formulaire',
    pathMatch: 'full',
  },
  {
    path: 'formulaire',
    component: Formulaire,
  },
];
