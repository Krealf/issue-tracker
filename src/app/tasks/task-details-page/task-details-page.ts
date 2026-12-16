import { Component, DestroyRef, inject, input, Signal } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskDetailsDialog } from '../task-details-dialog/task-details-dialog';
import { Board, Task } from '../../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { DeleteConfirmationDialog } from '../../shared/delete-confirmation-dialog/delete-confirmation-dialog';

export type TaskDetailsResult =
  | {
      type: 'delete';
      title: string;
      id: string;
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

  readonly taskId = input.required<Task['id']>();
  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<{ board: Board }>;

  ngOnInit() {
    this.openDetailsDialog();
  }

  private defaultDialogConfiguration() {
    return {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
    };
  }

  private openDetailsDialog() {
    const detailsDialogRef = this.dialog.open<TaskDetailsResult>(TaskDetailsDialog, {
      ...this.defaultDialogConfiguration(),
      ariaLabelledBy: 'task-details-title',
      data: {
        taskId: this.taskId(),
        board: this.routerOutletData().board,
      },
    });

    detailsDialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result?.type === 'delete') {
        this.openConfirmDeleteDialog(result.id, result.title);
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

  private openConfirmDeleteDialog(id: string, title: string) {
    const deleteDialogRef = this.dialog.open(DeleteConfirmationDialog, {
      ...this.defaultDialogConfiguration(),
      ariaLabelledBy: 'confirm-delete-title',
      data: {
        type: 'task',
        title: title,
        id: id,
      },
    });

    deleteDialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.backToBoard();
    });

    this.destroyRef.onDestroy(() => {
      deleteDialogRef.close();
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
