import { patchState, signalStoreFeature, withMethods } from '@ngrx/signals';
import { addEntity, removeEntity, updateEntity } from '@ngrx/signals/entities';
import { Todo } from '../../models/todo.interface';

export function withTodoEntities() {
  return signalStoreFeature(
    withMethods((store: any) => ({
      addTodo(todo: Todo) {
        patchState(store, addEntity(todo, { collection: 'todo' }));
      },

      updateTodo(id: number, changes: Partial<Todo>) {
        patchState(store, updateEntity({ id, changes }, { collection: 'todo' }));
      },

      removeTodo(id: number) {
        patchState(store, removeEntity(id, { collection: 'todo' }));
      },

      toggleTodo(id: number) {
        const todo = store.todoEntityMap()[id];
        if (todo) {
          patchState(store, updateEntity(
            { id, changes: { completed: !todo.completed } },
            { collection: 'todo' }
          ));
        }
      },
    }))
  );
}