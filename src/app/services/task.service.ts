import { inject, Service, signal } from '@angular/core';
import { Board, Column, Task } from '../../types';
import { TASK_CONFIG } from '../config/task-config.token';
import { HttpClient } from '@angular/common/http';

@Service()
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/tasks';
  private readonly config = inject(TASK_CONFIG);
  private readonly _tasks = signal<Task[]>([]);
  public readonly tasks = this._tasks.asReadonly();

  public create(newTask: Task): void {
    if (this._tasks().length < this.config.maxTasks) {
      this._tasks.update((tasks) => [...tasks, newTask]);
    }
  }

  public update(taskId: Task['id'], updatedFields: Partial<Task>): void {
    this._tasks.update((tasksList) =>
      tasksList.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            ...updatedFields,
          };
        }
        return task;
      }),
    );
  }

  public remove(taskId: string): void {
    if (this._tasks().length > this.config.minTasks) {
      this._tasks.update((tasks) => tasks.filter((task) => task.id !== taskId));
    }
  }

  public getColumnTasks(columnId: Column['id']) {
    return this.tasks().filter((task) => task.columnId === columnId);
  }

  public getTask(taskId: Task['id']) {
    return this._tasks().find((task) => task.id === taskId);
  }

  getTasksByBoardId(boardId: Board['id']) {
    return this.http.get<Task[]>(`${this.url}/?boardId=${boardId}`);
  }
}
