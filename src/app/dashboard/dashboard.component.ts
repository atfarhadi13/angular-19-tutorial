// src/app/dashboard/dashboard.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Dashboard</h1>
    <p>Protected area (login required).</p>
    <a routerLink="/">Back Home</a>
  `,
})
export class DashboardComponent {}
