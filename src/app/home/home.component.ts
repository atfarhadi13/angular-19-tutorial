// src/app/home/home.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Home</h1>
    <p>Welcome! Try the protected routes:</p>
    <nav>
      <a routerLink="/dashboard">Dashboard</a> |
      <a routerLink="/admin">Admin</a> |
      <a routerLink="/reports">Reports</a>
    </nav>
  `,
})
export class HomeComponent {}
