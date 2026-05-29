export interface Post {
  id: string;
  title: string;
  content?: string;
}

export interface PostState {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
}
