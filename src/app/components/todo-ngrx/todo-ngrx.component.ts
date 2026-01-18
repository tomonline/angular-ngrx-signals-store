import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TodosActions from '../../store-ngrx/todo.actions';
import * as TodosSelectors from '../../store-ngrx/todo.selectors';

@Component({
  selector: 'app-todo-ngrx',
  imports: [ AsyncPipe ],
  templateUrl: './todo-ngrx.component.html',
  styleUrls: ['./todo-ngrx.component.scss'],
})
export class TodoNgrxComponent {

  private store = inject(Store);

  todos$ = this.store.select(TodosSelectors.selectAllTodos);
  isLoading$ = this.store.select(TodosSelectors.selectIsLoading);
  error$ = this.store.select(TodosSelectors.selectError);

  constructor() {
    this.store.dispatch(TodosActions.loadTodos());
  }

  reload() {
    this.store.dispatch(TodosActions.loadTodos());
  }

  toggleTodo(id: number) {
    this.store.dispatch(TodosActions.toggleTodo(id));
  }
}
