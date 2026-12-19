import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../../types';
import { DIALOG_DATA } from '@angular/cdk/dialog';
import { TaskFormData } from '../task-form-dialog/task-form-dialog';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-task-reactive-form-dialog',
  styleUrl: './task-reactive-form-dialog.scss',
  templateUrl: './task-reactive-form-dialog.html',
})
export class TaskReactiveFormDialog {
  readonly taskFormData = inject<TaskFormData>(DIALOG_DATA);

  boardColumns = this.taskFormData.board.columns;
  boardId = this.taskFormData.board.id;

  readonly title = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });
  readonly description = new FormControl('', {
    nonNullable: true,
  });
  readonly subtasks = new FormControl<Task['subtasks']>([]);
  readonly selectedColumn = new FormControl<Task['columnId']>(this.boardColumns?.[0]?.id);

  readonly task = new FormGroup({
    title: this.title,
    description: this.description,
    subtasks: this.subtasks,
    columnId: this.selectedColumn,
  });

  save() {
    this.task.markAllAsTouched();
  }
}
