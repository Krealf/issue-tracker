import { Component, inject } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Task } from '../../types';
import { FormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TASK_CONFIG } from '../config/task-config.token';

export type TaskFormData = { mode: 'create' } | { mode: 'edit'; taskId: Task['id'] };

@Component({
  imports: [FormsModule],
  selector: 'app-task-form-dialog',
  styleUrl: './task-form-dialog.scss',
  templateUrl: './task-form-dialog.html',
})
export class TaskFormDialog {
  private readonly taskService = inject(TaskService);
  private readonly taskConfig = inject(TASK_CONFIG);
  private readonly dialogRef = inject(DialogRef);

  protected readonly data = inject<TaskFormData>(DIALOG_DATA);

  protected taskTitle = '';
  protected taskDescription = '';
  protected subtasks: Task['subtasks'] = [];

  submit() {
    this.taskTitle = this.taskTitle.trim();
    if (!this.taskTitle) {
      return;
    }
    this.taskDescription = this.taskDescription.trim();
    const subtasks = this.subtasks
      .map((item) => ({
        ...item,
        title: item.title.trim(),
      }))
      .filter((item) => !!item.title);

    const task = {
      id: crypto.randomUUID(),
      title: this.taskTitle,
      description: this.taskDescription,
      subtasks: subtasks,
      columnId: 'launch-todo',
      boardId: 'launch',
    };

    this.taskService.createTask(task).subscribe();
    this.dialogRef.close();
  }

  removeSubtask(id: string) {
    this.subtasks = this.subtasks.filter((item) => item.id !== id);
  }

  addSubtask() {
    if (this.subtasks.length < this.taskConfig.maxSubtasks) {
      this.subtasks.push({
        id: crypto.randomUUID(),
        title: '',
        completed: false,
      });
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
