import { Component, DestroyRef, inject, input, Signal } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { Board } from '../../../types';
import { DEFAULT_DIALOG_CONFIG } from '../../config/dialog.config';
import { bindDialogLifecycle } from '../../utils/bind-dialog-lifecycle';

@Component({
  selector: 'app-task-create-page',
  template: '',
})
export class TaskCreatePage {
  destroyRef = inject(DestroyRef);
  dialog = inject(Dialog);
  router = inject(Router);

  readonly boardId = input.required<Board['id']>();
  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<{ board: Board }>;

  constructor() {
    const createDialogRef = this.dialog.open(TaskFormDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      ariaLabelledBy: 'task-form-title',
      data: {
        mode: 'create',
        board: this.routerOutletData().board,
      },
    });

    bindDialogLifecycle(createDialogRef, this.destroyRef, () => this.backToBoard());
  }

  backToBoard() {
    this.router.navigate(['/boards/', this.boardId()]);
  }
}
