import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

interface ConfirmDeleteData {
  type: 'board' | 'task';
  title: string;
}

@Component({
  imports: [],
  selector: 'app-delete-confirmation-dialog',
  styleUrl: './delete-confirmation-dialog.scss',
  templateUrl: './delete-confirmation-dialog.html',
})
export class DeleteConfirmationDialog {
  private dialogRef = inject<DialogRef<boolean>>(DialogRef);

  readonly data = inject<ConfirmDeleteData>(DIALOG_DATA);

  confirm() {
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
