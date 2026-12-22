import { Routes } from '@angular/router';
import { BoardPage } from './boards/board-page/board-page';
import { TaskDetailsPage } from './tasks/task-details-page/task-details-page';
import { TaskCreatePage } from './tasks/task-create-page/task-create-page';
import { TaskEditPage } from './tasks/task-edit-page/task-edit-page';
import { BoardEditPage } from './boards/board-edit-page/board-edit-page';
import { IndexPage } from './boards/index-page/index-page';
import { BoardCreatePage } from './boards/board-create-page/board-create-page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: IndexPage,
  },
  {
    path: 'boards/new',
    component: BoardCreatePage,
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
        path: 'tasks/:taskId/edit/:formType',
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
