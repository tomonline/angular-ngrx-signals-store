import { createAction } from "@ngrx/store";
import { Todo } from "../models/todo.interface";

export const loadTodos = createAction('[Todo] Load Todos');
export const loadTodosSuccess = createAction('[Todo] Load Todos Success', (todos: Todo[]) => ({ todos }));
export const loadTodosFailure = createAction('[Todo] Load Todos Failure', (error: any) => ({ error }));

export const addTodo = createAction('[Todo] Add Todo', (todo: Todo) => ({ todo }));
export const removeTodo = createAction('[Todo] Remove Todo', (id: number) => ({ id }));
export const toggleTodo = createAction('[Todo] Toggle Todo', (id: number) => ({ id }));