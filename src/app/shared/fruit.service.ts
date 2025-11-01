import { Injectable } from '@angular/core';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class FruitService {
  private fruits = [
    'apple','apricot','avocado','banana','blackberry','blueberry',
    'cherry','coconut','fig','grape','grapefruit','kiwi',
    'lemon','lime','mango','melon','orange','peach','pear','plum','raspberry','strawberry','watermelon'
  ];

  // Simulate HTTP: delay ~400ms and return filtered values
  search(term: string): Observable<string[]> {
    const q = term.trim().toLowerCase();
    return timer(400).pipe(
      switchMap(() => of(this.fruits)),
      map(list => q ? list.filter(x => x.includes(q)) : list.slice(0, 8))
    );
  }
}
