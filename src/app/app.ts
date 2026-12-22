import { Component, inject, signal } from '@angular/core';
import { Sidebar } from './layout/sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Sidebar, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  host: {
    '[attr.data-theme]': 'isDarkMode() ? "dark" : "light"',
  },
})
export class App {
  protected isDarkMode = signal<boolean>(false);
}
