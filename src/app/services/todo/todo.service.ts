import { Injectable, signal } from '@angular/core';
import { Todo, TodoFilter } from '@models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  constructor() {}

  todoList = signal<Todo[]>([]);
  filter = signal<TodoFilter>(TodoFilter.All);

  addTodo(todo: Todo): void {
    this.todoList.update((todos: Todo[]) => [...todos, todo]);
  }

  updateTodo(updatedTodo: Todo): void {
    this.todoList.update((todos: Todo[]) =>
      todos.map((todo) =>
        todo.id === updatedTodo.id ? { ...updatedTodo } : todo,
      ),
    );
  }

  removeTodo(id: string): void {
    this.todoList.update((todos: Todo[]) =>
      todos.filter((todo) => todo.id !== id),
    );
  }

  removeAllCompletedTodos(): void {
    this.todoList.update((todos: Todo[]) =>
      todos.filter((todo) => !todo.completed),
    );
  }

  toggleTodo(id: string): void {
    this.todoList.update((todos: Todo[]) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  toggleAllTodos(toggle: boolean): void {
    this.todoList.update((todos: Todo[]) =>
      todos.map((todo) => ({ ...todo, completed: toggle })),
    );
  }
}
