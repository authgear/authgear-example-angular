import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import authgear from '@authgear/web';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { UserService } from './services/user.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Configure Authgear before the app renders. The SDK requires configure()
    // to complete before any other call (finishAuthentication, fetchUserInfo),
    // so blocking bootstrap here removes the race that otherwise leaves the
    // redirect flow unauthenticated.
    provideAppInitializer(async () => {
      // Instantiate UserService first so its onSessionStateChange delegate is
      // registered before configure() runs and can observe the initial state.
      inject(UserService);
      try {
        await authgear.configure({
          endpoint: environment.authgearEndpoint,
          clientID: environment.authgearClientID,
          sessionType: 'refresh_token',
        });
      } catch (e) {
        // Don't block bootstrap if Authgear is unreachable; the app renders in
        // the logged-out state and login can be retried.
        console.error('Authgear configure() failed', e);
      }
    }),
  ],
};
