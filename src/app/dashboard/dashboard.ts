import { Component, inject, input } from '@angular/core';
import { Column, Task } from '../../types';
import { TaskCard } from '../task-card/task-card';
import { TaskService } from '../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [TaskCard],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly taskService = inject(TaskService);
  public readonly column = input<string>();
  public readonly columns = input<Column[]>([]);

  getVisibleColumnTasks(columnId: Column['id']): Task[] {
    const tasks = this.taskService.getColumnTasks(columnId);

    if (this.column()) {
      return tasks.filter((task) => task.columnId === this.column());
    }

    return tasks;
  }

  onOpenTask(id: Task['id']): void {
    this.router.navigate(['tasks', id], {
      relativeTo: this.route,
    });
  }
}
