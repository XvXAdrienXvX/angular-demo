import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import { clinicPreset } from './core/theme/clinic';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    providePrimeNG({
      theme: {
        preset: clinicPreset,
        options: {
          // Keep PrimeNG styles in their own layer so Tailwind utilities win over them.
          cssLayer: { name: 'primeng', order: 'theme, base, primeng' },
          // The clinic theme is light-only. PrimeNG's default ("system") switches to
          // dark surfaces whenever the OS is in dark mode, which turned table rows black.
          darkModeSelector: 'none',
        },
      },
    }),
  ],
};
