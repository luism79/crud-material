import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import  locatePt from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';

registerLocaleData(locatePt, 'pt-BR');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
