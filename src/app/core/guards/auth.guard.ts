// src/app/core/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, CanLoadFn, CanActivateChildFn, Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth.service';

function evaluateAccess(requiredRoles?: string[] | string): true | UrlTree {
  const auth = inject(AuthService);
  const router = inject(Router);

  // Not logged in → redirect to /login?redirect=…
  if (!auth.isLoggedIn) {
    const target = router.getCurrentNavigation()?.extractedUrl.toString() ?? router.url;
    return router.createUrlTree(['/login'], { queryParams: { redirect: target } });
  }

  // Role check (optional)
  if (!auth.hasRole(requiredRoles)) {
    // Not authorized → send to a forbidden page (or home)
    return router.createUrlTree(['/forbidden']);
  }

  return true;
}

// Use `data: { roles: [...] }` on routes to require roles
export const canActivate: CanActivateFn = (route, _state) => {
  const roles = route.data?.['roles'] as string[] | string | undefined;
  return evaluateAccess(roles);
};

export const canActivateChild: CanActivateChildFn = (route, _state) => {
  const roles = route.data?.['roles'] as string[] | string | undefined;
  return evaluateAccess(roles);
};

// For lazy modules
export const canLoad: CanLoadFn = (route, _segments) => {
  const roles = route.data?.['roles'] as string[] | string | undefined;
  return evaluateAccess(roles);
};
