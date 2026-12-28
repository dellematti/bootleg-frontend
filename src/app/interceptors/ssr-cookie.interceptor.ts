import { isPlatformServer } from '@angular/common';
import {
  HttpContextToken,
  HttpInterceptorFn
} from '@angular/common/http';
import { inject, PLATFORM_ID, REQUEST } from '@angular/core';
import { environment } from '../../environments/environment';

export const FORWARD_BROWSER_COOKIES = new HttpContextToken<boolean>(() => false);

export const ssrCookieForwardInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const incomingRequest = inject(REQUEST, { optional: true });

  const shouldForwardCookies = req.context.get(FORWARD_BROWSER_COOKIES);

  if (!isPlatformServer(platformId)) {
    return next(req);
  }

  if (!shouldForwardCookies || !incomingRequest) {
    return next(req);
  }

  const cookieHeader = incomingRequest.headers.get('cookie');
  if (!cookieHeader) {
    return next(req);
  }

  const apiUrl = environment.apiUrl.replace(/\/$/, '');
  const isBackendCall = req.url === apiUrl || req.url.startsWith(`${apiUrl}/`);

  if (!isBackendCall) {
    return next(req);
  }

  const cloned = req.clone({
    withCredentials: true,
    headers: req.headers.set('Cookie', cookieHeader)
  });

  return next(cloned);
};




