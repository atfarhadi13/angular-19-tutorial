import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [RouterLink],
  template: `
    <h1>RxJS Basics</h1>
    <ul>
      <li><a routerLink="/search">Debounced Search (fromEvent + switchMap)</a></li>
      <li><a routerLink="/counter">Counter with BehaviorSubject</a></li>
    </ul>
  `,
})
export class HomePageComponent {}
