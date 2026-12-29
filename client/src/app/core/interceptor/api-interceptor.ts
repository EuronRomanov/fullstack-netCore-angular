import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BASE_API } from '../token/baseUrl.token';
import { AuthService } from '../Services/auth';
import { catchError, switchMap, throwError } from 'rxjs';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl = inject(BASE_API);
  const authService = inject(AuthService);

  const accessToken = authService.getAccessToken();

  const buildUrl = (url: string) =>
    url.startsWith('http') ? url : `${apiUrl}/${url.replace(/^\/+/, '')}`;

  let authReq = req;
  if (!req.url.startsWith('http')) {
    authReq = req.clone({
      url: buildUrl(req.url),
      setHeaders: accessToken ? { Authorization: `Bearer ${accessToken}` } : {}
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && authService.getRefreshToken()) {
        return authService.refreshToken(authService.getRefreshToken()!, accessToken ?? '').pipe(
          switchMap((response: any) => {
            if (response.isSuccessed && response.data) {
              authService.saveTokens(response.data.accessToken, response.data.refreshToken);
              const retryReq = req.clone({
                url: buildUrl(req.url),
                setHeaders: { Authorization: `Bearer ${response.data.accessToken}` }
              });
              return next(retryReq);
            }
            authService.logout();
            return throwError(() => new Error('Sesión expirada'));
          }),
          catchError((refreshError) => {
            authService.logout();
            return throwError(() => refreshError);
          })
        );
      }
      return throwError(() => error);
    })
  );
};
