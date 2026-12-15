import { Component, DestroyRef, inject, input } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskDetailsDialog } from '../task-details-dialog/task-details-dialog';
import { Task } from '../../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { DeleteConfirmationDialog } from '../../shared/delete-confirmation-dialog/delete-confirmation-dialog';
import { TaskService } from '../../services/task.service';

export type TaskDetailsResult =
  | {
      type: 'delete';
      title: string;
    }
  | {
      type: 'edit';
    };

@Component({
  selector: 'app-task-details-page',
  template: '',
})
export class TaskDetailsPage {
  private dialog = inject(Dialog);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private taskService = inject(TaskService);

  readonly taskId = input.required<Task['id']>();

  ngOnInit() {
    this.openDetails();
  }

  private defaultDialogConfiguration() {
    return {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
    };
  }

  private openDetails() {
    const detailsDialogRef = this.dialog.open<TaskDetailsResult>(TaskDetailsDialog, {
      ...this.defaultDialogConfiguration(),
      ariaLabelledBy: 'task-details-title',
      data: {
        taskId: this.taskId(),
      },
    });

    detailsDialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result?.type === 'delete') {
        this.openConfirmDeleteDialog(result.title);
        return;
      }

      if (result?.type === 'edit') {
        this.navigateToEdit();
        return;
      }

      this.backToBoard();
    });

    this.destroyRef.onDestroy(() => {
      detailsDialogRef.close();
    });
  }

  private openConfirmDeleteDialog(taskTitle: Task['title']) {
    const deleteDialogRef = this.dialog.open<boolean>(DeleteConfirmationDialog, {
      ...this.defaultDialogConfiguration(),
      ariaLabelledBy: 'confirm-delete-title',
      data: {
        type: 'task',
        title: taskTitle,
      },
    });

    deleteDialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result) {
        this.deleteTask();
        return;
      }

      this.backToBoard();
    });

    this.destroyRef.onDestroy(() => {
      deleteDialogRef.close();
    });
  }

  private deleteTask() {
    this.taskService.deleteTask(this.taskId()).subscribe({
      next: () => {
        this.backToBoard();
      },
    });
  }

  private backToBoard() {
    this.router.navigate(['../..'], {
      relativeTo: this.route,
    });
  }

  private navigateToEdit() {
    this.router.navigate(['./edit'], {
      relativeTo: this.route,
    });
  }
}
