import { Component, inject, signal } from '@angular/core';
import { applyEach, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { Subtask, Task } from '../../../types';
import { TaskFormData } from '../task-form-dialog/task-form-dialog';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { noWhitespaceValidatorForSignal } from '../../validators/no-white-space.validator';
import { TaskService } from '../../services/task.service';
import { TASK_CONFIG } from '../../config/task-config.token';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { getHttpErrorMessage } from '../../utils/get-http-error-message';

type TaskFormModel = Pick<Task, 'title' | 'description' | 'subtasks' | 'columnId'>;

@Component({
  imports: [FormField],
  selector: 'app-task-signal-form-dialog',
  styleUrl: './task-signal-form-dialog.scss',
  templateUrl: './task-signal-form-dialog.html',
})
export class TaskSignalFormDialog {
  private taskService = inject(TaskService);
  private dialogRef = inject(DialogRef);

  readonly taskConfig = inject(TASK_CONFIG);
  readonly taskFormData = inject<TaskFormData>(DIALOG_DATA);

  errorMessage = signal<string | null>(null);

  readonly taskModel = signal<TaskFormModel>({
    title: '',
    description: '',
    subtasks: [],
    columnId: '',
  });

  readonly taskForm = form(this.taskModel, (path) => {
    required(path.title, {
      message: 'Title is required.',
    });
    minLength(path.title, 3, {
      message: 'Title must be at least 3 characters long.',
    });
    required(path.columnId, {
      message: 'Column is required.',
    });
    noWhitespaceValidatorForSignal(path.title);
    applyEach(path.subtasks, (subtask) => {
      required(subtask.title, {
        message: 'Title is required.',
      });
      noWhitespaceValidatorForSignal(subtask.title);
    });
  });

  ngOnInit() {
    this.resetForm();
  }

  removeSubtask(index: number) {
    this.taskModel.update((value) => ({
      ...value,
      subtasks: value.subtasks.filter((_, i) => i !== index),
    }));
  }

  addSubtask() {
    if (this.taskModel().subtasks.length < this.taskConfig.maxSubtasks) {
      const newSubtask: Subtask = {
        id: crypto.randomUUID(),
        title: '',
        completed: false,
      };

      this.taskModel.update((value) => ({
        ...value,
        subtasks: [...value.subtasks, newSubtask],
      }));
    }
  }

  async save() {
    if (this.taskFormData.mode !== 'edit') return;
    const taskId = this.taskFormData.task.id;
    this.errorMessage.set(null);

    try {
      const success = await submit(this.taskForm, async (field) => {
        const partialChanges = field().value();

        await firstValueFrom(this.taskService.updateTask(taskId, partialChanges));
      });

      if (success) this.dialogRef.close();
    } catch (error) {
      this.errorMessage.set(getHttpErrorMessage(error));
    }
  }

  resetForm() {
    if (this.taskFormData.mode === 'edit') {
      this.errorMessage.set(null);

      const { id, boardId, ...taskData } = this.taskFormData.task;

      this.taskForm().reset(taskData);
    }
  }
}
