import { Component, inject, input } from '@angular/core';
import { BoardService } from '../../services/board.service';
import { RouterOutlet } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { TaskService } from '../../services/task.service';
import { BoardHeader } from '../board-header/board-header';
import { KanbanBoard } from '../kanban-board/kanban-board';

@Component({
  imports: [RouterOutlet, BoardHeader, KanbanBoard],
  selector: 'app-board-page',
  styleUrl: './board-page.scss',
  templateUrl: './board-page.html',
})
export class BoardPage {
  private boardService = inject(BoardService);
  private taskService = inject(TaskService);

  boardId = input.required<string>();

  boardResource = rxResource({
    params: () => ({ boardId: this.boardId() }),
    stream: ({ params }) => this.boardService.getBoardById(params.boardId),
  });

  tasksResource = rxResource({
    params: () => ({ boardId: this.boardId(), tasksVersion: this.taskService.tasksVersion() }),
    stream: ({ params }) => this.taskService.getTasksByBoardId(params.boardId),
  });
}
