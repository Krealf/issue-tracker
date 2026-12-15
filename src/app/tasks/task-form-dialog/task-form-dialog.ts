import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../../types';
import { FormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TASK_CONFIG } from '../../config/task-config.token';
import { TaskFormResult } from '../task-edit-page/task-edit-page';

export type TaskFormData = { mode: 'create' } | { mode: 'edit'; task: Task };

@Component({
  imports: [FormsModule],
  selector: 'app-task-form-dialog',
  styleUrl: './task-form-dialog.scss',
  templateUrl: './task-form-dialog.html',
})
export class TaskFormDialog {
  private taskService = inject(TaskService);
  private taskConfig = inject(TASK_CONFIG);
  private dialogRef = inject<DialogRef<TaskFormResult>>(DialogRef);

  readonly data = inject<TaskFormData>(DIALOG_DATA);

  taskTitle = signal<string>('');
  taskDescription = signal<string>('');
  subtasksList = signal<Task['subtasks']>([]);
  selectedColumn = signal<Task['columnId']>('');

  ngOnInit() {
    if (this.data.mode === 'edit') {
      this.taskService.getTaskById(this.data.task.id).subscribe({
        next: (task) => {
          this.taskTitle.set(task.title);
          this.taskDescription.set(task.description);
          this.subtasksList.set(task.subtasks);
          this.selectedColumn.set(task.columnId);
        },
      });
    }
  }

  removeSubtask(id: string) {
    this.subtasksList.update((value) => value.filter((item) => item.id !== id));
  }

  addSubtask() {
    if (this.subtasksList().length < this.taskConfig.maxSubtasks) {
      this.subtasksList.update((value) => [
        ...value,
        { id: crypto.randomUUID(), title: '', completed: false },
      ]);
    }
  }

  submit() {
    this.taskTitle.update((value) => value.trim());
    if (!this.taskTitle()) return;

    this.taskDescription.update((value) => value.trim());
    const subtasks = this.subtasksList()
      .map((item) => ({
        ...item,
        title: item.title.trim(),
      }))
      .filter((item) => !!item.title);

    if (this.data.mode === 'create') {
      const newTask = {
        id: crypto.randomUUID(),
        title: this.taskTitle(),
        description: this.taskDescription(),
        subtasks: subtasks,
        columnId: this.selectedColumn(),
        boardId: 'launch',
      };

      this.dialogRef.close(newTask);
      return;
    }

    if (this.data.mode === 'edit') {
      this.dialogRef.close({
        title: this.taskTitle(),
        description: this.taskDescription(),
        subtasks: subtasks,
        columnId: this.selectedColumn(),
      });
      return;
    }
  }

  close() {
    this.dialogRef.close();
  }
}
