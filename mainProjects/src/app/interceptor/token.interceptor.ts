import { HttpInterceptorFn } from '@angular/common/http';
import { LoginService } from '../services/login/login.service';
import { inject } from '@angular/core';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  if (req.url.includes('CheckLogin')) {
    return next(req);
  }

  const token = inject(LoginService).getToken();
  if (!token) return next(req);
  const newReq = req.clone({
    setHeaders:{
      Authorization: `Bearer ${token}`
    }
  })
  return next(newReq);
};
