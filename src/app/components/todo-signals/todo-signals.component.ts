import { Component, inject } from '@angular/core';
import { TodosSignalsStore } from '../../store-signals/todo.store';

@Component({
  selector: 'app-todo-signals',
  imports: [],
  templateUrl: './todo-signals.component.html',
  styleUrl: './todo-signals.component.scss',
})
export class TodoSignalsComponent {

  store = inject(TodosSignalsStore);

  constructor() {
    this.store.load();
  }

}
