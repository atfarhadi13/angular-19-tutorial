// src/app/shared/forbidden.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>403 — Forbidden</h1>
    <p>You don't have permission to view this page.</p>
    <a routerLink="/">Go back home</a>
  `,
})
export class ForbiddenComponent {}
