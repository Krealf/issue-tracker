import { inject, Service, signal } from '@angular/core';
import { Board } from '../../types';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Service()
export class BoardService {
  private readonly http = inject(HttpClient);

  private readonly url = 'http://localhost:3000/boards';

  readonly boardsResource = rxResource({
    stream: () => this.getBoards(),
  });

  private getBoards() {
    return this.http.get<Board[]>(this.url);
  }

  public createBoard(newBoard: Board) {
    return this.http.post(`${this.url}`, newBoard).pipe(tap(() => this.boardsResource.reload()));
  }

  public updateBoard(boardId: Board['id'], updatedFields: Partial<Board>) {
    return this.http
      .patch(`${this.url}/${boardId}`, updatedFields)
      .pipe(tap(() => this.boardsResource.reload()));
  }

  public deleteBoard(boardId: Board['id']) {
    return this.http.delete(`${this.url}/${boardId}`).pipe(tap(() => this.boardsResource.reload()));
  }
}
