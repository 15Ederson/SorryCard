import { Routes } from '@angular/router';
import { ApologyPage } from './apology-page';
import { LandingPage } from './landing-page';

export const routes: Routes = [
  { path: '', component: LandingPage, title: 'A Little Question' },
  { path: 'sorry', component: ApologyPage, title: 'I’m Sorry' },
  { path: '**', redirectTo: '' },
];
