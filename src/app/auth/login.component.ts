// src/app/auth/login.component.ts
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h1>Login</h1>
    <button (click)="login()">Login as Admin</button>
  `,
  standalone: true,
})
export class LoginComponent {
  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  login() {
    // Fake login: issue token + roles
    this.auth.login('fake-token', ['admin']);

    const redirect = this.route.snapshot.queryParamMap.get('redirect') || '/';
    this.router.navigateByUrl(redirect);
  }
}
