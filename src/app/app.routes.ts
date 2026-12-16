import { Routes } from '@angular/router';
import { BoardPage } from './boards/board-page/board-page';
import { TaskDetailsPage } from './tasks/task-details-page/task-details-page';
import { TaskCreatePage } from './tasks/task-create-page/task-create-page';
import { TaskEditPage } from './tasks/task-edit-page/task-edit-page';
import { BoardEditPage } from './boards/board-edit-page/board-edit-page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'boards/launch',
  },
  {
    path: 'boards/:boardId',
    component: BoardPage,
    children: [
      {
        path: 'tasks/new',
        component: TaskCreatePage,
      },
      {
        path: 'tasks/:taskId',
        component: TaskDetailsPage,
      },
      {
        path: 'tasks/:taskId/edit',
        component: TaskEditPage,
      },
    ],
  },
  {
    path: 'boards/:boardId/edit',
    component: BoardEditPage,
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];
