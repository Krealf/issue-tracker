import { inject, Service, signal } from '@angular/core';
import { Board } from '../../types';
import { HttpClient } from '@angular/common/http';

@Service()
export class BoardService {
  private readonly http = inject(HttpClient);

  private readonly url = 'http://localhost:3000/boards';

  private readonly _boardsVersion = signal(0);
  public readonly boardsVersion = this._boardsVersion.asReadonly();

  private readonly _activeBoardName = signal<Board['name']>('Platform Launch');
  public readonly activeBoardName = this._activeBoardName.asReadonly();

  setActiveBoardName(boardName: Board['name']) {
    this._activeBoardName.set(boardName);
  }

  getBoardById(boardId: Board['id']) {
    return this.http.get<Board>(`${this.url}/${boardId}`);
  }

  getBoards() {
    return this.http.get<Board[]>(this.url);
  }
}
