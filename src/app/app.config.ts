import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { TodosEffects } from './store-ngrx/todo.effects';
import { todoReducer } from './store-ngrx/todo.reducer';
import { TODOS_FEATURE_KEY } from './store-ngrx/todo.selectors';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    provideState(TODOS_FEATURE_KEY, todoReducer),
    provideEffects([TodosEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
]
};
