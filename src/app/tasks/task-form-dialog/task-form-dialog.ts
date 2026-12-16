import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Board, Task } from '../../../types';
import { FormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TASK_CONFIG } from '../../config/task-config.token';
import { finalize } from 'rxjs';

export type TaskFormData =
  { mode: 'create'; board: Board } | { mode: 'edit'; task: Task; board: Board };

@Component({
  imports: [FormsModule],
  selector: 'app-task-form-dialog',
  styleUrl: './task-form-dialog.scss',
  templateUrl: './task-form-dialog.html',
})
export class TaskFormDialog {
  private taskService = inject(TaskService);
  private taskConfig = inject(TASK_CONFIG);
  private dialogRef = inject(DialogRef);

  readonly taskFormData = inject<TaskFormData>(DIALOG_DATA);

  boardColumns = this.taskFormData.board.columns;
  boardId = this.taskFormData.board.id;

  taskTitle = signal<string>('');
  taskDescription = signal<string>('');
  subtasksList = signal<Task['subtasks']>([]);
  selectedColumn = signal<Task['columnId']>(this.boardColumns?.[0]?.id);
  isSaving = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  ngOnInit() {
    if (this.boardColumns.length === 0) {
      alert('Отсутствуют колонки для задачи. Добавьте хотя бы одну колонку на доску.');
      this.close();
      return;
    }

    if (this.taskFormData.mode === 'edit') {
      this.taskTitle.set(this.taskFormData.task.title);
      this.taskDescription.set(this.taskFormData.task.description);
      this.subtasksList.set(this.taskFormData.task.subtasks);
      this.selectedColumn.set(this.taskFormData.task.columnId);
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
    if (!this.selectedColumn()) return;

    this.taskDescription.update((value) => value.trim());
    const subtasks = this.subtasksList()
      .map((item) => ({
        ...item,
        title: item.title.trim(),
      }))
      .filter((item) => !!item.title);

    if (this.taskFormData.mode === 'create') {
      const newTask = {
        id: crypto.randomUUID(),
        title: this.taskTitle(),
        description: this.taskDescription(),
        subtasks: subtasks,
        columnId: this.selectedColumn(),
        boardId: this.boardId,
      };

      this.createTask(newTask);
      return;
    }

    if (this.taskFormData.mode === 'edit') {
      const updatedFiles = {
        title: this.taskTitle(),
        description: this.taskDescription(),
        subtasks: subtasks,
        columnId: this.selectedColumn(),
      };

      this.updateTask(this.taskFormData.task.id, updatedFiles);
      return;
    }
  }

  private createTask(newTask: Task) {
    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.taskService
      .createTask(newTask)
      .pipe(
        finalize(() => {
          this.isSaving.set(false);
        }),
      )
      .subscribe({
        next: () => {
          console.log('Успешное создание задачи');
          this.close();
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message || 'Ошибка создания новой задачи');
          console.error(err);
        },
      });
  }

  private updateTask(taskId: Task['id'], updatedFields: Partial<Task>) {
    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.taskService
      .updateTask(taskId, updatedFields)
      .pipe(
        finalize(() => {
          this.isSaving.set(false);
        }),
      )
      .subscribe({
        next: () => {
          console.log('Успешное изменение задачи');
          this.close();
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message || 'Ошибка сохранения изменений задачи');
          console.error(err);
        },
      });
  }

  close() {
    this.dialogRef.close();
  }
}
