import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostStore } from '@stores/post.store';
// import { patchState, signalState } from '@ngrx/signals';
// import { Post, PostState } from '@models/post.model';

@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule],
  providers: [PostStore],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent implements OnInit {
  public formBuilder: FormBuilder = inject(FormBuilder);

  public postForm = this.formBuilder.nonNullable.group({
    title: ['', { validators: [Validators.required] }],
  });

  public postStore = inject(PostStore);

  public ngOnInit(): void {
    this.postStore.loadPosts();
  }

  public onSubmit(): void {
    if (this.postForm.valid) {
      const title = this.postForm.value.title;

      this.postStore.addPost(title ?? '');
      this.postForm.reset();
    }
  }

  public deletePost(postId: string): void {
    const confirmDelete = confirm('Are you sure you want to delete this post?');

    if (confirmDelete) {
      this.postStore.deletePost(postId);
    }
  }

  // Old implementation using signalState and patchState --- IGNORE ---
  // public state = signalState<PostState>({
  //   posts: [],
  //   isLoading: false,
  //   error: null,
  // });

  // public onSubmit(): void {
  //   if (this.postForm.valid) {
  //     const title = this.postForm.value.title;

  //     const newPost: Post = {
  //       id: crypto.randomUUID(),
  //       title: title ?? '',
  //       content: 'Content of ' + title,
  //     };
  //     // console.log('New Post:', newPost);
  //     const updtatedPosts = [...this.state.posts(), newPost];

  //     // console.log('Updated Posts:', updtatedPosts);
  //     patchState(this.state, (state) => ({
  //       ...state,
  //       posts: updtatedPosts,
  //     }));

  //     this.postForm.reset();
  //   }
  // }

  // public deletePost(postId: string): void {
  //   const updatedPosts = this.state
  //     .posts()
  //     .filter((post) => post.id !== postId);

  //   patchState(this.state, (state) => ({
  //     ...state,
  //     posts: updatedPosts,
  //   }));
  // }
}
