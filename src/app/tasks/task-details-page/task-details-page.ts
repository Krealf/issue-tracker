import { Component, DestroyRef, inject, input } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskDetailsDialog } from '../task-details-dialog/task-details-dialog';
import { Task } from '../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmDeleteDialog } from '../confirm-delete-dialog/confirm-delete-dialog';

@Component({
  selector: 'app-task-details-page',
  template: '',
})
export class TaskDetailsPage {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = inject(Dialog);

  protected readonly taskId = input.required<Task['id']>();

  openConfirmDeleteDialog() {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'confirm-delete-title',
      data: {
        type: "task",
        title: this.taskId(),
        taskId: this.taskId(),
      },
    });

    dialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.router.navigate(['../..'], {
        relativeTo: this.route,
      });
    });

    this.destroyRef.onDestroy(() => {
      dialogRef.close();
    });
  }

  ngOnInit() {
    // Типизируем событие диалога, т.е. нам может прийти delete или edit
    const dialogRef = this.dialog.open<'delete' | 'edit'>(TaskDetailsDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'task-details-title',
      data: {
        taskId: this.taskId(),
      },
    });

    // Подписываемся на уделение и возвращённое событие из диалога
    dialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result === 'delete') {
        this.openConfirmDeleteDialog();
        return;
      }

      this.router.navigate(['../..'], {
        relativeTo: this.route,
      });
    });

    this.destroyRef.onDestroy(() => {
      dialogRef.close();
    });
  }
}
