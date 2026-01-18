import { computed, inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { addEntity, entityConfig, removeEntity, setAllEntities, updateEntity, withEntities } from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { TodosApi } from '../api/todos.api';
import { Todo } from '../models/todo.interface';

type Status = 'idle' | 'loading' | 'success' | 'error';

const todoConfig = entityConfig({
  entity: {} as Todo,
  collection: 'todo'
});

export const TodosSignalsStore = signalStore(
  { providedIn: 'root' },

  // entity collection
  withEntities(todoConfig),

  // non-entity state
  withState<{ status: Status; error: string | null }>({
    status: 'idle',
    error: null,
  }),

  withMethods((store, api = inject(TodosApi)) => {
    // derived signals
    const todos = computed(() => store.todoEntities());
    const isLoading = computed(() => store.status() === 'loading');

    const load = rxMethod<void>(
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
    );

    const addTodo = (todo: Todo) => {
      patchState(store, addEntity(todo, { collection: 'todo' }));
    };

    const updateTodo = (id: number, changes: Partial<Todo>) => {
      patchState(store, updateEntity({ id, changes }, { collection: 'todo' }));
    };

    const removeTodo = (id: number) => {
      patchState(store, removeEntity(id, { collection: 'todo' }));
    };

    const toggleTodo = (id: number) => {
      const todo = store.todoEntityMap()[id];
      if (todo) {
        updateTodo(id, { completed: !todo.completed });
      }
    };

    return { todos, isLoading, load, addTodo, updateTodo, removeTodo, toggleTodo };
  })
);