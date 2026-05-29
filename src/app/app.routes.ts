import { Routes } from '@angular/router';
import { ProductsComponent } from './futures/dashboard/pages/products/products.component';
import { SettingsComponent } from './futures/dashboard/pages/settings/settings.component';
import { GalleryComponent } from './futures/dashboard/pages/gallery/gallery.component';
import { HomeComponent } from './futures/dashboard/pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'posts',
    pathMatch: 'full',
  },
  {
    path: 'posts',
    loadComponent: () =>
      import('./futures/posts/pages/posts/posts.component').then(
        (m) => m.PostsComponent,
      ),
  },
  {
    path: 'signal',
    loadComponent: () =>
      import('./futures/signal/signal.component').then(
        (m) => m.SignalComponent,
      ),
  },
  {
    path: 'todos',
    loadComponent: () =>
      import('./futures/todos/todos.component').then((m) => m.TodosComponent),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./futures/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'gallery',
        component: GalleryComponent,
      },
      {
        path: 'products',
        component: ProductsComponent,
      },
      {
        path: 'settings',
        component: SettingsComponent,
      },
    ],
  },
];
