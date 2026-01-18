import { inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStoreFeature, withMethods } from '@ngrx/signals';
import { setAllEntities } from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { TodosApi } from '../../api/todos.api';


export function withTodoLoader() {
  return signalStoreFeature(
    withMethods((store, api = inject(TodosApi)) => ({
      load: rxMethod<void>(
        pipe(
          tap(() => patchState(store, { status: 'loading', error: null })),
          switchMap(() =>
            api.getTodos().pipe(
              tapResponse({
                next: (items) => {
                  patchState(store, setAllEntities(items, { collection: 'todo' }));
                  patchState(store, { status: 'success', error: null });
                },
                error: (err) => {
                  patchState(store, { status: 'error', error: String(err) });
                },
              })
            )
          )
        )
      ),
    }))
  );
}