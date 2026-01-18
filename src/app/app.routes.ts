import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'todos-ngrx',
        loadComponent: () => import('./components/todo-ngrx/todo-ngrx.component').then(m => m.TodoNgrxComponent)    
    },
    {
        path: 'todos-signals',
        loadComponent: () => import('./components/todo-signals/todo-signals.component').then(m => m.TodoSignalsComponent)
    },
    {
        path: '',
        redirectTo: 'todos-ngrx',
        pathMatch: 'full'
    }
];
