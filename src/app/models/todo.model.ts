export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export enum TodoFilter {
  All = 'all',
  Active = 'active',
  Completed = 'completed',
}
