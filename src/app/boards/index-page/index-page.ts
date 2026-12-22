import { Component, inject } from '@angular/core';
import { BoardService } from '../../services/board.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-index-page',
  styleUrl: './index-page.scss',
  templateUrl: './index-page.html',
})
export class IndexPage {
  private boardService = inject(BoardService);
  readonly boardsResource = this.boardService.boardsResource;
}
