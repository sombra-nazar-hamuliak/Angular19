import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { Todo, TodoFilter } from '@models/todo.model';
import { TodoService } from '@services/todo/todo.service';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todo-body',
  imports: [TodoItemComponent],
  templateUrl: './todo-body.component.html',
  styleUrls: ['./todo-body.component.scss', '../../todos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoBodyComponent {
  public todoService = inject(TodoService);

  todos = this.todoService.todoList;

  public updateTodo(updatedTodo: Todo): void {
    this.todoService.updateTodo(updatedTodo);
  }

  public removeTodo(todoId: string): void {
    console.log('todoId: ', todoId);

    this.todoService.removeTodo(todoId);
  }

  public toggleTodo(todoId: string): void {
    this.todoService.toggleTodo(todoId);
  }

  public toggleAllTodos(event: Event): void {
    const todos = this.todoService.todoList();

    const target = event.target as HTMLInputElement;

    this.todoService.toggleAllTodos(target.checked);
  }

  public todoCount = computed(() => {
    const todoList = this.todoService.todoList();

    return todoList.length;
  });

  isAllTodosCompleted = computed(() => {
    const todos = this.todoService.todoList();

    return todos.every((item) => item.completed);
  });

  visibleTodos = computed(() => {
    const filter = this.todoService.filter();
    const todos = this.todoService.todoList();

    return todos.filter((todo: Todo) => {
      if (filter === TodoFilter.Active) {
        return !todo.completed;
      } else if (filter === TodoFilter.Completed) {
        return todo.completed;
      }
      return true;
    });
  });
}
