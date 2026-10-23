import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login/login.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const loggedData = inject(LoginService).getToken();
  if(loggedData !== null){
    return true;
  }else{
    router.navigateByUrl("Login");
    return false;
  }
  
};
