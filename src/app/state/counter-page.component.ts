import { Component } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { CounterService } from './counter.service';

@Component({
  standalone: true,
  selector: 'app-counter-page',
  imports: [AsyncPipe, NgIf],
  template: `
    <h1>Counter (BehaviorSubject)</h1>
    <h2>{{ counter.count$ | async }}</h2>

    <button (click)="counter.dec()">-</button>
    <button (click)="counter.inc()">+</button>
    <button (click)="counter.reset()">Reset</button>

    <p *ngIf="counter.isEven$ | async">Even number ✅</p>
    <p *ngIf="!(counter.isEven$ | async)">Odd number 🔢</p>

    <p><small>Pattern: BehaviorSubject → exposed as observable; derived stream with map()</small></p>
  `,
})
export class CounterPageComponent {
  constructor(public counter: CounterService) {}
}
