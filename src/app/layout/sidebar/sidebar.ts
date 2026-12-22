import { Component, inject, model } from '@angular/core';
import { BoardService } from '../../services/board.service';
import { ToggleSwitch } from '../../shared/toggle-switch/toggle-switch';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [ToggleSwitch, NgOptimizedImage, RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly boardService = inject(BoardService);
  readonly boardsResource = this.boardService.boardsResource;

  public isDarkMode = model(false);
}
