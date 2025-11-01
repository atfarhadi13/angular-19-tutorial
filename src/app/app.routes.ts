import { Routes } from '@angular/router';
import { HomePageComponent } from './home/home-page.component';
import { RxSearchComponent } from './search/rx-search.component';
import { CounterPageComponent } from './state/counter-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'search', component: RxSearchComponent },
  { path: 'counter', component: CounterPageComponent },
  { path: '**', redirectTo: '' },
];
