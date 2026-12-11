import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Board } from '../../types';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Service()
export class BoardService {
  private readonly url = 'http://localhost:3000/boards';
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _boards = signal<Board[]>([]);
  public readonly boards = this._boards.asReadonly();

  private readonly _activeBoardName = signal<Board['name']>('Platform Launch');
  public readonly activeBoardName = this._activeBoardName.asReadonly();

  setActiveBoardName(boardName: Board['name']) {
    this._activeBoardName.set(boardName);
  }

  getBoardById(boardId: Board['id']) {
    return this.http.get<Board>(`${this.url}/${boardId}`);
  }

  loadBoards(): void {
    this.http
      .get<Board[]>(this.url)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((boards) => this._boards.set(boards));
  }
}
