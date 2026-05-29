import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { TodoService } from '@services/todo/todo.service';
import { TodoFilter } from '@models/todo.model';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-todo-footer',
  imports: [NgClass],
  templateUrl: './todo-footer.component.html',
  styleUrls: ['./todo-footer.component.scss', '../../todos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFooterComponent {
  public todoFilter = TodoFilter;
  public todoService = inject(TodoService);

  public filter = this.todoService.filter;

  public todoCount = computed(() => {
    const todoList = this.todoService.todoList();

    return todoList.length;
  });

  public isAtLeaseOneTodoIsCompleted = computed(() => {
    const todoList = this.todoService.todoList();

    return todoList.some((item) => item.completed);
  });

  public todosLeftCount = computed(() => {
    const todoList = this.todoService.todoList();

    return todoList.filter((item) => !item.completed).length;
  });

  public changeFilter(filterName: TodoFilter) {
    this.filter.set(filterName);
  }

  public clearCompleted(): void {
    this.todoService.removeAllCompletedTodos();
  }
}
