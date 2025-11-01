// src/app/admin/users/users.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Users</h1>
    <ul>
      <li *ngFor="let u of users">{{ u.name }} — {{ u.role }}</li>
    </ul>
    <a routerLink="/admin">Back to Admin Home</a>
  `,
})
export class UsersComponent {
  users = [
    { name: 'Amin', role: 'admin' },
    { name: 'Sara', role: 'analyst' },
    { name: 'John', role: 'viewer' },
  ];
}
