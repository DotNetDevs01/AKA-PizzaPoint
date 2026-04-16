import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedRole = route.data['role'] as string;

  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  if (auth.role() === expectedRole) {
    return true;
  }

  if (auth.role() === 'Admin') {
    return router.createUrlTree(['/admin']);
  }

  return router.createUrlTree(['/customer']);
};
