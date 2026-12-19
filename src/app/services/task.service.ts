import { inject, Service, signal } from '@angular/core';
import { Board, Task } from '../../types';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Service()
export class TaskService {
  private readonly http = inject(HttpClient);

  private readonly url = 'http://localhost:3000/tasks';

  private readonly _tasksVersion = signal(0);
  public readonly tasksVersion = this._tasksVersion.asReadonly();

  public createTask(newTask: Task) {
    return this.http.post(`${this.url}`, newTask).pipe(
      tap(() => {
        this._tasksVersion.update((value) => value + 1);
      }),
    );
  }

  public updateTask(taskId: Task['id'], updatedFields: Partial<Task>) {
    return this.http.patch(`${this.url}/${taskId}`, updatedFields).pipe(
      tap(() => {
        this._tasksVersion.update((value) => value + 1);
      }),
    );
  }

  public deleteTask(taskId: Board['id']) {
    return this.http.delete(`${this.url}/${taskId}`).pipe(
      tap(() => {
        this._tasksVersion.update((value) => value + 1);
      }),
    );
  }

  getTasksByBoardId(boardId: Board['id']) {
    return this.http.get<Task[]>(`${this.url}/?boardId=${boardId}`);
  }

  getTaskById(taskId: Task['id']) {
    return this.http.get<Task>(`${this.url}/${taskId}`);
  }
}
