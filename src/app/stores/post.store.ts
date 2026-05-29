import {
  signalStore,
  withState,
  withMethods,
  withComputed,
  patchState,
  withHooks,
} from '@ngrx/signals';
import { Post, PostState } from '@models/post.model';
import { computed, inject } from '@angular/core';
import { PostService } from '../services/post/post.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tap } from 'rxjs/internal/operators/tap';
import { switchMap } from 'rxjs/internal/operators/switchMap';
import { pipe } from 'rxjs/internal/util/pipe';
import { throwError } from 'rxjs/internal/observable/throwError';
import { finalize } from 'rxjs/internal/operators/finalize';

export const PostStore = signalStore(
  { providedIn: 'root' },
  withState<PostState>({
    posts: [],
    isLoading: false,
    error: null,
  }),
  withComputed(({ posts }) => ({
    postCount: computed(() => posts().length),
  })),
  withMethods((state, postService = inject(PostService)) => ({
    addPost(title: string) {
      const newPost: Post = {
        id: crypto.randomUUID(),
        title: title,
        content: 'Content of ' + title,
      };
      const updtatedPosts = [...state.posts(), newPost];

      patchState(state, {
        posts: updtatedPosts,
      });
    },
    deletePost(postId: string) {
      const updatedPosts = state.posts().filter((post) => post.id !== postId);

      patchState(state, {
        posts: updatedPosts,
      });
    },
    loadPosts: rxMethod<void>(
      pipe(
        tap(() => patchState(state, { isLoading: true, error: null })),
        switchMap(() => {
          return postService.getPosts().pipe(
            tap({
              next: (posts) => patchState(state, { posts, isLoading: false }),
              error: (error) =>
                patchState(state, { error: error.message, isLoading: false }),
            }),
          );
        }),
        finalize(() => patchState(state, { isLoading: false })),
      ),
    ),
  })),
  //   withHooks({
  //     onInit(state) {
  //       state.loadPosts();
  //     },
  //   }),
);
