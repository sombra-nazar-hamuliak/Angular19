import { Injectable } from '@angular/core';
import { Observable, throwError, of } from 'rxjs';
import { delay, switchMap } from 'rxjs/operators';
import { Post } from '../../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  constructor() {}

  getPosts(): Observable<Post[]> {
    const posts: Post[] = [
      {
        id: crypto.randomUUID(),
        title: 'Post 1',
        content: 'Content of post 1',
      },
      {
        id: crypto.randomUUID(),
        title: 'Post 2',
        content: 'Content of post 2',
      },
      {
        id: crypto.randomUUID(),
        title: 'Post 3',
        content: 'Content of post 3',
      },
    ];

    const networkDelay = Math.floor(Math.random() * 2000) + 500;
    // Simulate random failure: 30% chance to fail
    return of(null).pipe(
      delay(networkDelay),
      switchMap(() => {
        if (Math.random() < 0.3) {
          return throwError(() => new Error('Failed to load posts'));
        }
        return of(posts);
      }),
    );
  }
}
