import { computed } from '@angular/core';
import { signalStore, withComputed, withState } from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';
import { withTodoEntities } from './store/todo-entities.feature';
import { withTodoLoader } from './store/todo-loader.feature';
import { todoConfig } from './store/todo.config';

type Status = 'idle' | 'loading' | 'success' | 'error';

export const TodosSignalsStore = signalStore(
  { providedIn: 'root' },
  withEntities(todoConfig),
  withState<{ status: Status; error: string | null }>({
    status: 'idle',
    error: null,
  }),
  withComputed((store) => ({
    todos: computed(() => store.todoEntities()),
    isLoading: computed(() => store.status() === 'loading'),
  })),
  withTodoLoader(),
  withTodoEntities()
);