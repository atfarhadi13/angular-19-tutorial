import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private readonly _count = new BehaviorSubject<number>(0);
  readonly count$: Observable<number> = this._count.asObservable();

  readonly isEven$ = this.count$.pipe(map(n => n % 2 === 0));

  inc() { this._count.next(this._count.value + 1); }
  dec() { this._count.next(this._count.value - 1); }
  reset() { this._count.next(0); }
}
