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
  public readonly columns = input<Column[]>([]);
  public readonly tasks = input<Task[]>([]);

  getVisibleColumnTasks(columnId: Column['id']): Task[] {
    return this.tasks().filter((task) => task.columnId === columnId);
  }

  onOpenTask(id: Task['id']): void {
    this.router.navigate(['tasks', id], {
      relativeTo: this.route,
    });
  }
}
