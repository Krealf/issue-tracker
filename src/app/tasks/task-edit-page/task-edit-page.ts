import { Component, DestroyRef, inject, input, Signal } from '@angular/core';
import { ActivatedRoute, Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { Dialog } from '@angular/cdk/dialog';
import { Board, Task } from '../../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { TaskService } from '../../services/task.service';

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
  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<{ board: Board }>;

  ngOnInit() {
    this.taskService
      .getTaskById(this.taskId())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (task) => this.openEditDialog(task),
        error: (err) => {
          alert(err?.error?.message || 'Ошибка загрузки данных задачи с сервера');
          this.backToBoard();
        },
      });
  }

  openEditDialog(task: Task) {
    const dialogRef = this.dialog.open(TaskFormDialog, {
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaLabelledBy: 'task-details-title',
      data: {
        mode: 'edit',
        task: task,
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
    this.router.navigate(['../../..'], {
      relativeTo: this.route,
    });
  }
}
