import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/internal/operators/delay';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
  ];

  constructor() {}

  getUsers() {
    const delayTime = Math.floor(Math.random() * 2000) + 500; // Simulate network delay between 500ms and 2500ms

    return of(this.users).pipe(delay(delayTime));
  }
}
