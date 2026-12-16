import { Component, DestroyRef, inject, Signal } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { Board } from '../../../types';

@Component({
  selector: 'app-task-create-page',
  template: '',
})
export class TaskCreatePage {
  destroyRef = inject(DestroyRef);
  dialog = inject(Dialog);
  router = inject(Router);
  route = inject(ActivatedRoute);

  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<{ board: Board }>;

  constructor() {
    const dialogRef = this.dialog.open(TaskFormDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'task-form-title',
      data: {
        mode: 'create',
        board: this.routerOutletData().board,
      },
    });

    dialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.backToBoard();
    });

    this.destroyRef.onDestroy(() => {
      dialogRef.close();
    });
  }

  backToBoard() {
    this.router.navigate(['../..'], {
      relativeTo: this.route,
    });
  }
}
