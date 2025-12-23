import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// Enable production mode if environment flag is set
if (environment.production) {
  enableProdMode();
}

// Bootstrap the main application module
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(error => console.error(error));
