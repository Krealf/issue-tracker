import { DialogRef } from '@angular/cdk/dialog';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export function bindDialogLifecycle<R, C>(
  dialogRef: DialogRef<R, C>,
  destroyRef: DestroyRef,
  onClosed: (value: R | undefined) => void,
) {
  dialogRef.closed.pipe(takeUntilDestroyed(destroyRef)).subscribe(onClosed);

  destroyRef.onDestroy(() => {
    dialogRef.close();
  });
}
