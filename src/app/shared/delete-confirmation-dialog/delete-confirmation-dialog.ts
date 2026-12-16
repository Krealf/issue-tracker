import { Component, inject, signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TaskService } from '../../services/task.service';
import { finalize } from 'rxjs';

interface ConfirmDeleteData {
  type: 'board' | 'task';
  title: string;
  id: string;
}

@Component({
  imports: [],
  selector: 'app-delete-confirmation-dialog',
  styleUrl: './delete-confirmation-dialog.scss',
  templateUrl: './delete-confirmation-dialog.html',
})
export class DeleteConfirmationDialog {
  private taskService = inject(TaskService);
  private dialogRef = inject(DialogRef);

  readonly data = inject<ConfirmDeleteData>(DIALOG_DATA);

  isSaving = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  confirm() {
    if (this.data.type === 'task') {
      this.deleteTask(this.data.id);
    }
  }

  private deleteBoard() {}

  private deleteTask(taskId: string) {
    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.taskService
      .deleteTask(taskId)
      .pipe(
        finalize(() => {
          this.isSaving.set(false);
        }),
      )
      .subscribe({
        next: () => {
          console.log('Успешное удаление задачи');
          this.cancel();
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message || 'Ошибка удаления задачи');
          console.error(err);
        },
      });
  }

  cancel() {
    this.dialogRef.close();
  }
}
