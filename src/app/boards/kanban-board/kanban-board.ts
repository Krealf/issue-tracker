import { Component, inject, input } from '@angular/core';
import { TaskCard } from '../../tasks/task-card/task-card';
import { ActivatedRoute, Router } from '@angular/router';
import { Column, Task } from '../../../types';

@Component({
  imports: [TaskCard],
  selector: 'app-kanban-board',
  styleUrl: './kanban-board.scss',
  templateUrl: './kanban-board.html',
})
export class KanbanBoard {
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
