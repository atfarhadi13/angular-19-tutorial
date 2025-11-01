// src/app/core/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token: string | null = null;
  private _roles: string[] = [];

  get isLoggedIn(): boolean {
    return !!this._token;
  }

  login(token: string, roles: string[] = []) {
    this._token = token;
    this._roles = roles;
  }

  logout() {
    this._token = null;
    this._roles = [];
  }

  hasRole(required: string | string[] | undefined): boolean {
    if (!required || required.length === 0) return true;
    const need = Array.isArray(required) ? required : [required];
    return need.every(r => this._roles.includes(r));
  }
}
