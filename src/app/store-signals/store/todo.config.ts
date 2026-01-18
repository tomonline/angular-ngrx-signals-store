import { entityConfig } from '@ngrx/signals/entities';
import { Todo } from '../../models/todo.interface';

export const todoConfig = entityConfig({
  entity: {} as Todo,
  collection: 'todo'
});