import { Component, computed, inject, output } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Subtask, Task } from '../../types';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { rxResource } from '@angular/core/rxjs-interop';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';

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
  private readonly taskService = inject(TaskService);
  private readonly dialogRef = inject(DialogRef);
  private readonly taskId = inject<TaskDetailsData>(DIALOG_DATA).taskId;

  taskResource = rxResource({
    params: () => ({ taskId: this.taskId, tasksVersion: this.taskService.tasksVersion() }),
    stream: ({ params }) => this.taskService.getTaskById(params.taskId),
  });

  protected readonly subtasks = computed(() => this.taskResource.value()?.subtasks ?? []);
  protected readonly subtasksCount = computed(() => this.subtasks()?.length);
  protected readonly completedSubtasksCount = computed(() =>
    this.subtasks()?.reduce((acc, currentValue) => (currentValue.completed ? acc + 1 : acc), 0),
  );
  protected readonly description = computed(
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

  editTask() {
    console.log('Нажат кнопка изменения задачи');
  }

  deleteTask(taskId: Task['id'] | undefined) {
    if (taskId == null) {
      return;
    }

    this.dialogRef.close({ type: 'delete', title: this.taskResource.value()?.title });
  }

  close() {
    this.dialogRef.close();
  }
}
