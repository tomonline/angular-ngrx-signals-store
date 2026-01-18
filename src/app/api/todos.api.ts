import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Todo } from '../models/todo.interface';

@Injectable({ providedIn: 'root' })
export class TodosApi {
  getTodos(): Observable<Todo[]> {

    const shouldFail = false;
    if (shouldFail) return throwError(() => new Error('API failed')).pipe(delay(600));

    return of<Todo[]>([
      { id: 1, title: 'Buy beans', completed: false },
      { id: 2, title: 'Write NgRx comparison', completed: true },
      { id: 3, title: 'Walk', completed: false },
    ]).pipe(delay(600));
  }
}
