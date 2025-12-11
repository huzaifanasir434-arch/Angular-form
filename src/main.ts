import '@angular/compiler';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import {  ClaimForm } from './app/claim-form/claim-form';

bootstrapApplication(ClaimForm  , {
  providers: [
    provideZonelessChangeDetection(),
    importProvidersFrom(ReactiveFormsModule)
  ],
}).catch((err) => console.error(err));
