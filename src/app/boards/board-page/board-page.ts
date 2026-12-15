import { Component, inject, input } from '@angular/core';
import { Header } from '../header/header';
import { BoardService } from '../services/board.service';
import { Dashboard } from '../dashboard/dashboard';
import { RouterOutlet } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { TaskService } from '../services/task.service';

@Component({
  imports: [Header, Dashboard, RouterOutlet],
  selector: 'app-board-page',
  styleUrl: './board-page.scss',
  templateUrl: './board-page.html',
})
export class BoardPage {
  private readonly boardService = inject(BoardService);
  private readonly taskService = inject(TaskService);

  public readonly boardId = input.required<string>();

  boardResource = rxResource({
    params: () => ({ boardId: this.boardId() }),
    stream: ({ params }) => this.boardService.getBoardById(params.boardId),
  });

  tasksResource = rxResource({
    params: () => ({ boardId: this.boardId(), tasksVersion: this.taskService.tasksVersion() }),
    stream: ({ params }) => this.taskService.getTasksByBoardId(params.boardId),
  });
}
