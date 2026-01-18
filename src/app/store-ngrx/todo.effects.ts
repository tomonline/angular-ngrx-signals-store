import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, of, switchMap } from "rxjs";
import { TodosApi } from "../api/todos.api";
import * as TodosActions from "./todo.actions";

@Injectable()
export class TodosEffects {

    private actions$ = inject(Actions);
    private api = inject(TodosApi);

    load$ = createEffect(() =>
        this.actions$.pipe(
            ofType(TodosActions.loadTodos),
            switchMap(() =>
                this.api.getTodos().pipe(
                    map(todos => TodosActions.loadTodosSuccess(todos)),
                    catchError(error => of(TodosActions.loadTodosFailure(error)))
                )
            )
        )
    );
}