import { Component, inject, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subtask, Task } from '../../../types';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TaskFormData } from '../task-form-dialog/task-form-dialog';
import { noWhitespaceValidator } from '../../validators/no-white-space.validator';
import { TASK_CONFIG } from '../../config/task-config.token';
import { TaskService } from '../../services/task.service';
import { finalize } from 'rxjs';
import { getHttpErrorMessage } from '../../utils/get-http-error-message';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-task-reactive-form-dialog',
  styleUrl: './task-reactive-form-dialog.scss',
  templateUrl: './task-reactive-form-dialog.html',
})
export class TaskReactiveFormDialog {
  private taskService = inject(TaskService);
  private dialogRef = inject(DialogRef);

  readonly taskConfig = inject(TASK_CONFIG);
  readonly taskFormData = inject<TaskFormData>(DIALOG_DATA);

  isSaving = signal(false);
  errorMessage = signal<string | null>(null);

  boardColumns = this.taskFormData.board.columns;

  readonly title = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3), noWhitespaceValidator],
  });
  readonly description = new FormControl('', {
    nonNullable: true,
  });
  readonly subtasks = new FormArray<ReturnType<typeof this.createSubtaskGroup>>([]);
  readonly selectedColumn = new FormControl<Task['columnId']>(this.boardColumns?.[0]?.id, {
    nonNullable: true,
    validators: [Validators.required],
  });

  readonly task = new FormGroup({
    title: this.title,
    description: this.description,
    subtasks: this.subtasks,
    columnId: this.selectedColumn,
  });

  ngOnInit() {
    this.resetForm();
  }

  private createSubtaskGroup(subtask: Subtask) {
    return new FormGroup({
      id: new FormControl(subtask.id, { nonNullable: true }),
      title: new FormControl(subtask.title, {
        validators: [Validators.required, noWhitespaceValidator],
        nonNullable: true,
      }),
      completed: new FormControl(subtask.completed, {
        nonNullable: true,
      }),
    });
  }

  removeSubtask(index: number) {
    this.subtasks.removeAt(index);
    this.subtasks.markAsDirty();
  }

  addSubtask() {
    if (this.subtasks.length < this.taskConfig.maxSubtasks) {
      const newSubtask: Subtask = {
        id: crypto.randomUUID(),
        title: '',
        completed: false,
      };

      this.subtasks.push(this.createSubtaskGroup(newSubtask));
      this.subtasks.markAsDirty();
    }
  }

  save() {
    if (this.taskFormData.mode !== 'edit') return;

    if (this.isSaving()) return;
    this.task.markAllAsTouched();
    if (!this.task.valid) return;

    const partialChanges = this.task.getRawValue();

    this.isSaving.set(true);
    this.errorMessage.set(null);
    this.task.disable();

    this.taskService
      .updateTask(this.taskFormData.task.id, partialChanges)
      .pipe(
        finalize(() => {
          this.isSaving.set(false);
          this.task.enable();
        }),
      )
      .subscribe({
        next: () => {
          console.log('Успешное изменение задачи');
          this.dialogRef.close();
        },
        error: (error) => {
          this.errorMessage.set(getHttpErrorMessage(error));
        },
      });
  }

  resetForm() {
    if (this.taskFormData.mode === 'edit') {
      this.errorMessage.set(null);
      const subtasks = this.taskFormData.task.subtasks;

      this.subtasks.clear();
      subtasks.forEach((subtask) => this.subtasks.push(this.createSubtaskGroup(subtask)));

      this.task.reset(this.taskFormData.task, { overwriteDefaultValue: true });
    }
  }
}
