import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Board, Subtask } from '../../../types';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { rxResource } from '@angular/core/rxjs-interop';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { TaskDetailsResult } from '../task-details-page/task-details-page';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

export interface TaskDetailsData {
  taskId: string;
  board: Board;
}

@Component({
  selector: 'app-task-details-dialog',
  styleUrl: './task-details-dialog.scss',
  templateUrl: './task-details-dialog.html',
  imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger, FormsModule],
})
export class TaskDetailsDialog {
  private taskService = inject(TaskService);
  private dialogRef = inject<DialogRef<TaskDetailsResult>>(DialogRef);
  protected taskDetailsData = inject<TaskDetailsData>(DIALOG_DATA);

  taskResource = rxResource({
    params: () => ({
      taskId: this.taskDetailsData.taskId,
      tasksVersion: this.taskService.tasksVersion(),
    }),
    stream: ({ params }) => this.taskService.getTaskById(params.taskId),
  });

  readonly subtasks = computed(() => this.taskResource.value()?.subtasks ?? []);
  readonly subtasksCount = computed(() => this.subtasks().length);
  readonly completedSubtasksCount = computed(
    () => this.subtasks().filter((subtask) => subtask.completed).length,
  );
  readonly description = computed(
    () => this.taskResource.value()?.description?.trim() || 'No description.',
  );

  isSaving = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  selectedColumn = linkedSignal(() => this.taskResource.value()?.columnId);

  toggleSubtask(subtaskId: Subtask['id'], event: Event) {
    event.preventDefault();

    const task = this.taskResource.value();

    if (!task) return;

    const newSubtasks = task.subtasks.map((subtask) => {
      if (subtask.id === subtaskId) {
        return {
          ...subtask,
          completed: !subtask.completed,
        };
      }
      return subtask;
    });

    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.taskService
      .updateTask(task.id, { subtasks: newSubtasks })
      .pipe(
        finalize(() => {
          this.isSaving.set(false);
        }),
      )
      .subscribe({
        next: () => {
          console.log('Успешное изменение задачи');
        },
        error: (err) => {
          this.errorMessage.set(
            err?.error?.message || 'Не удалось изменить состояние подзадачи. Попробуйте ещё раз.',
          );
          console.error(err);
        },
      });
  }

  requestDelete() {
    const task = this.taskResource.value();

    if (!task) return;

    this.dialogRef.close({ type: 'delete', title: task.title, id: task.id });
  }

  requestEdit() {
    const task = this.taskResource.value();

    if (!task) return;

    this.dialogRef.close({ type: 'edit' });
  }

  close() {
    this.dialogRef.close();
  }
}
