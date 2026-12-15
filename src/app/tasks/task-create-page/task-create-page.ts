import { Component, DestroyRef, inject } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-task-create-page',
  template: '',
})
export class TaskCreatePage {
  destroyRef = inject(DestroyRef);
  dialog = inject(Dialog);
  router = inject(Router);
  route = inject(ActivatedRoute);

  constructor() {
    const dialogRef = this.dialog.open(TaskFormDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'task-form-title',
      data: {
        mode: 'create'
      }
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
}
