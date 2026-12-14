import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';

@Component({
  imports: [RouterLink, CdkMenuItem, CdkMenu, CdkMenuTrigger],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly boardName = input<string>();

  readonly editRequested = output<void>();
  readonly deleteRequested = output<void>();
}
