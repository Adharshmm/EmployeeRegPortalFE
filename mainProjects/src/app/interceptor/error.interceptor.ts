import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { LoginService } from '../services/login/login.service';
import { inject } from '@angular/core';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const logService = inject(LoginService);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('api/GetToken')) {
        const isContinue = confirm('Are you sure want to Continue');
        if (isContinue) {
          logService.tokenExpired$.next(true);
        }
      }
      return throwError(() => error);
    })
  );
};
