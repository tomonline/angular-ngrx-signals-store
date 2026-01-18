import { createEntityAdapter, EntityState } from "@ngrx/entity";
import { createReducer, on } from "@ngrx/store";
import { Todo } from "../models/todo.interface";
import * as TodoActions from "./todo.actions";

export const todosAdapter = createEntityAdapter<Todo>();

export interface TodoState extends EntityState<Todo> {
    status : 'idle' | 'loading' | 'error';
    error: string | null;
}

export const initialTodoState: TodoState = todosAdapter.getInitialState({
    status: 'idle',
    error: null
});

export const todoReducer = createReducer(
    initialTodoState,
    on(TodoActions.loadTodos, (state) => ({
        ...state,
        status: 'loading',
        error: null
    })
    ),
    on(TodoActions.loadTodosSuccess, (state, { todos }) =>
        todosAdapter.setAll(todos, {
            ...state,
            status: 'idle',
            error: null
        })
    ),
    on(TodoActions.loadTodosFailure, (state, { error }) => ({
        ...state,
        status: 'error',
        error: error
    })
    ),

    // Add Todo
    on(TodoActions.addTodo, (state, { todo }) =>
        todosAdapter.addOne(todo, state)
    ),

    // Remove Todo
    on(TodoActions.removeTodo, (state, { id }) =>
        todosAdapter.removeOne(id, state)
    ),

    // Toggle Todo
    on(TodoActions.toggleTodo, (state, { id }) => {
        const todo = state.entities[id];
        if (todo) {
            const updatedTodo = { ...todo, completed: !todo.completed };
            return todosAdapter.updateOne({ id, changes: updatedTodo }, state);
        }
        return state;
    })
);