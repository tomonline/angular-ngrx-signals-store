import { createFeatureSelector, createSelector } from "@ngrx/store";
import { todosAdapter, TodoState } from "./todo.reducer";

export const TODOS_FEATURE_KEY = 'todos';

const selectFeature = createFeatureSelector<TodoState>(TODOS_FEATURE_KEY);

const { selectAll } = todosAdapter.getSelectors(selectFeature);

export const selectAllTodos = selectAll;
export const selectStatus = createSelector(selectFeature, s => s.status);
export const selectError = createSelector(selectFeature, s => s.error);
export const selectIsLoading = createSelector(selectStatus, status => status === 'loading');
