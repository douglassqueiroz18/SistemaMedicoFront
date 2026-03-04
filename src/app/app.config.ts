import { ApplicationConfig, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideNgxMask } from 'ngx-mask';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http'; // Importante para o Service
import { provideAnimations } from '@angular/platform-browser/animations'; // Importante para o Material

// --- ADICIONE ESSES DOIS IMPORTS ABAIXO ---
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

// Registra os dados de português para o Angular
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(), // Habilita o uso do HttpClient nos seus services
    provideAnimations(), // Habilita as animações do Angular Material
    provideNgxMask(),
    { provide: LOCALE_ID, useValue: 'pt-BR' } // Define o idioma global como PT-BR
  ]
};
