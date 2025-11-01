// src/app/admin/admin-home.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Admin Home</h1>
    <p>Role: admin required.</p>
    <nav>
      <a routerLink="/admin/users">Manage Users</a> |
      <a routerLink="/">Home</a>
    </nav>
  `,
})
export class AdminHomeComponent {}
