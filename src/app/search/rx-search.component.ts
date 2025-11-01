// src/app/search/rx-search.component.ts
import { Component, ElementRef, OnInit, ViewChild, DestroyRef, inject } from '@angular/core';
import { AsyncPipe, NgForOf, NgIf } from '@angular/common';
import { fromEvent, Observable, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, startWith, switchMap } from 'rxjs/operators';
import { FruitService } from '../shared/fruit.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  selector: 'app-rx-search',
  imports: [NgIf, NgForOf, AsyncPipe],
  template: `
    <h1>Debounced Search</h1>
    <input #q type="text" placeholder="Type to search fruits..." />
    <p *ngIf="loading$ | async">Loading...</p>
    <ul><li *ngFor="let item of results$ | async">{{ item }}</li></ul>
  `,
})
export class RxSearchComponent implements OnInit {
  @ViewChild('q', { static: true }) input!: ElementRef<HTMLInputElement>;

  results$!: Observable<string[]>;
  loading$!: Observable<boolean>;

  // 👇 ensures the operator always has a valid injection context
  private readonly destroyRef = inject(DestroyRef);

  constructor(private api: FruitService) {}

  ngOnInit(): void {
    const keyups$ = fromEvent<InputEvent>(this.input.nativeElement, 'input').pipe(
      map(() => this.input.nativeElement.value),
      startWith('')
    );

    const loadingStart$ = keyups$.pipe(map(() => true));
    const loadingStop$  = keyups$.pipe(
      switchMap(term => this.api.search(term).pipe(
        map(() => false),
        catchError(() => of(false))
      ))
    );

    this.loading$ = loadingStart$.pipe(
      switchMap(() => loadingStop$),
      startWith(false),
      takeUntilDestroyed(this.destroyRef)   // ⬅️ pass destroyRef
    );

    this.results$ = keyups$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.api.search(term).pipe(
        catchError(() => of(['(error) failed to load']))
      )),
      takeUntilDestroyed(this.destroyRef)   // ⬅️ pass destroyRef
    );
  }
}
