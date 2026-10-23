import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../../services/login/login.service';

export const vicePresidentGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const VP = inject(LoginService).isVicePresident();
  if (VP) {
    return true;
  }
  return router.createUrlTree(['/employees']);
};
