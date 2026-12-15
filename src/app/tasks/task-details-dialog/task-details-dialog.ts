import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Subtask } from '../../../types';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { rxResource } from '@angular/core/rxjs-interop';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { TaskDetailsResult } from '../task-details-page/task-details-page';

export interface TaskDetailsData {
  taskId: string;
}

@Component({
  selector: 'app-task-details-dialog',
  styleUrl: './task-details-dialog.scss',
  templateUrl: './task-details-dialog.html',
  imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
})
export class TaskDetailsDialog {
  private taskService = inject(TaskService);
  private dialogRef = inject<DialogRef<TaskDetailsResult>>(DialogRef);
  private taskId = inject<TaskDetailsData>(DIALOG_DATA).taskId;

  taskResource = rxResource({
    params: () => ({ taskId: this.taskId, tasksVersion: this.taskService.tasksVersion() }),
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

  toggleSubtask(subtaskId: Subtask['id']) {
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

    this.taskService.updateTask(task.id, { subtasks: newSubtasks }).subscribe();
  }

  requestDelete() {
    const task = this.taskResource.value();

    if (!task) return;

    this.dialogRef.close({ type: 'delete', title: task.title });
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
