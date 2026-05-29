import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TodoService } from '@services/todo/todo.service';
import { inject } from '@angular/core';
import { Todo } from '@models/todo.model';

@Component({
  selector: 'app-todo-header',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-header.component.html',
  styleUrls: ['./todo-header.component.scss', '../../todos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoHeaderComponent {
  textControl: FormControl = new FormControl('', { nonNullable: true });

  todoService = inject(TodoService);

  addTodo(event: Event) {
    event.preventDefault();
    const value = this.textControl.value.trim();

    if (value) {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        title: value,
        completed: false,
      };

      this.todoService.addTodo(newTodo);
      this.textControl.reset();
    }
  }
}
