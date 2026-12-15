import { Component, DestroyRef, inject, input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Dialog } from '@angular/cdk/dialog';
import { Task } from '../../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { TaskService } from '../../services/task.service';

export type TaskFormResult = Pick<Task, 'title' | 'description' | 'subtasks' | 'columnId'>;

@Component({
  imports: [],
  selector: 'app-task-edit-page',
  template: '',
})
export class TaskEditPage {
  private dialog = inject(Dialog);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private taskService = inject(TaskService);

  readonly taskId = input.required<Task['id']>();

  ngOnInit() {
    this.taskService
      .getTaskById(this.taskId())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (task) => this.openEditDialog(task),
      });
  }

  openEditDialog(task: Task) {
    const dialogRef = this.dialog.open<TaskFormResult>(TaskFormDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'task-details-title',
      data: {
        mode: 'edit',
        task: task,
      },
    });

    dialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result) {
        this.updateTask(result);
      }
    });

    this.destroyRef.onDestroy(() => {
      dialogRef.close();
    });
  }

  updateTask(updatedFields: Partial<Task>) {
    this.taskService.updateTask(this.taskId(), updatedFields).subscribe({
      next: () => {
        this.backToBoard();
      },
    });
  }

  backToBoard() {
    this.router.navigate(['../../..'], {
      relativeTo: this.route,
    });
  }
}
