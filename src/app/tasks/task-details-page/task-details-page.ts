import { Component, DestroyRef, inject, input, Signal } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskDetailsDialog } from '../task-details-dialog/task-details-dialog';
import { Board, Task } from '../../../types';
import { Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { DeleteConfirmationDialog } from '../../shared/delete-confirmation-dialog/delete-confirmation-dialog';
import { DEFAULT_DIALOG_CONFIG } from '../../config/dialog.config';
import { bindDialogLifecycle } from '../../utils/bind-dialog-lifecycle';

@Component({
  selector: 'app-task-details-page',
  template: '',
})
export class TaskDetailsPage {
  private dialog = inject(Dialog);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly boardId = input.required<Board['id']>();
  readonly taskId = input.required<Task['id']>();
  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<{ board: Board }>;

  ngOnInit() {
    this.openDetailsDialog();
  }

  private openDetailsDialog() {
    const detailsDialogRef = this.dialog.open<Task['title']>(TaskDetailsDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      ariaLabelledBy: 'task-details-title',
      data: {
        taskId: this.taskId(),
        board: this.routerOutletData().board,
      },
    });

    bindDialogLifecycle(detailsDialogRef, this.destroyRef, (taskTitle) => {
      if (taskTitle != null) {
        this.openDeleteDialog(taskTitle);
        return;
      }

      this.backToBoard();
    });
  }

  private openDeleteDialog(title: Task['title']) {
    const deleteDialogRef = this.dialog.open(DeleteConfirmationDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      ariaLabelledBy: 'confirm-delete-title',
      data: {
        type: 'task',
        title,
        id: this.taskId(),
      },
    });

    bindDialogLifecycle(deleteDialogRef, this.destroyRef, () => this.backToBoard());
  }

  private backToBoard() {
    this.router.navigate(['/boards/', this.boardId()]);
  }
}
