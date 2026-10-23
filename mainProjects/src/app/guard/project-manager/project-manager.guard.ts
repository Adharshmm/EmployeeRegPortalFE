import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../../services/login/login.service';

export const projectManagerGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const PM = inject(LoginService).isProjectManager();
  if (PM) {
    return true;
  }
  return router.createUrlTree(['/employees']);
};
