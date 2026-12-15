import { Component, input, output } from '@angular/core';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CdkMenu, CdkMenuItem, RouterLink, CdkMenuTrigger],
  selector: 'app-board-header',
  styleUrl: './board-header.scss',
  templateUrl: './board-header.html',
})
export class BoardHeader {
  readonly boardName = input<string>();

  readonly editRequested = output<void>();
  readonly deleteRequested = output<void>();
}
