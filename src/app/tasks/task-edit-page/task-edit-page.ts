import { Component, DestroyRef, inject, input, Signal } from '@angular/core';
import { Router, ROUTER_OUTLET_DATA } from '@angular/router';
import { Dialog } from '@angular/cdk/dialog';
import { Board, Task } from '../../../types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TaskService } from '../../services/task.service';
import { TaskReactiveFormDialog } from '../task-reactive-form-dialog/task-reactive-form-dialog';
import { TaskSignalFormDialog } from '../task-signal-form-dialog/task-signal-form-dialog';
import { DEFAULT_DIALOG_CONFIG } from '../../config/dialog.config';
import { bindDialogLifecycle } from '../../utils/bind-dialog-lifecycle';
import { TaskFormData } from '../task-form-dialog/task-form-dialog';

@Component({
  imports: [],
  selector: 'app-task-edit-page',
  template: '',
})
export class TaskEditPage {
  private dialog = inject(Dialog);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private taskService = inject(TaskService);

  readonly boardId = input.required<Board['id']>();
  readonly taskId = input.required<Task['id']>();
  readonly formType = input.required<'reactive' | 'signal'>();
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
    const editDialogRef = this.dialog.open<
      void,
      TaskFormData,
      TaskReactiveFormDialog | TaskSignalFormDialog
    >(this.formType() === 'reactive' ? TaskReactiveFormDialog : TaskSignalFormDialog, {
      ...DEFAULT_DIALOG_CONFIG,
      ariaLabelledBy: 'task-details-title',
      data: {
        mode: 'edit',
        task: task,
        board: this.routerOutletData().board,
      },
    });

    bindDialogLifecycle(editDialogRef, this.destroyRef, () => this.backToBoard());
  }

  backToBoard() {
    this.router.navigate(['/boards/', this.boardId()]);
  }
}
