import { Component } from '@angular/core';
import { TodoHeaderComponent } from './components/todo-header/todo-header.component';
import { TodoBodyComponent } from './components/todo-body/todo-body.component';
import { TodoFooterComponent } from './components/todo-footer/todo-footer.component';

@Component({
  selector: 'app-todos',
  imports: [TodoHeaderComponent, TodoBodyComponent, TodoFooterComponent],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.scss',
})
export class TodosComponent {}
