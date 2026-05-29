import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { Todo } from '@models/todo.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-item',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.scss', '../../todos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItemComponent {
  public todo = input.required<Todo>();
  public updateTodo = output<Todo>();
  public removeTodo = output<string>();
  public toggleTodo = output<string>();

  @ViewChild('editInput') editInput?: ElementRef;

  public textControl: FormControl = new FormControl('', { nonNullable: true });
  public isEditMode = signal<boolean>(false);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.editInput?.nativeElement.contains(
      event.target as Node,
    );

    if (!clickedInside) {
      this.isEditMode.set(false);
    }
  }

  public changeToEditMode(): void {
    this.isEditMode.set(true);
    this.textControl.setValue(this.todo().title);

    setTimeout(() => {
      this.editInput?.nativeElement.focus();
    }, 0);
  }

  public changeTodoStatus(): void {
    this.toggleTodo.emit(this.todo().id);
  }

  public changeTodoTitle(): void {
    const value = this.textControl.value.trim();

    if (value) {
      this.updateTodo.emit({
        ...this.todo(),
        title: value,
      });
    }

    this.isEditMode.set(false);
    this.textControl.reset();
  }

  public removeEntity(): void {
    this.removeTodo.emit(this.todo().id);
  }
}
