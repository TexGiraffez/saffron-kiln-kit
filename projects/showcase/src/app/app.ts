import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Theme, ThemeService } from 'saffron-kiln-kit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly theme = inject(ThemeService);

  protected readonly links = [
    { path: '/colors', label: 'Colors' },
    { path: '/typography', label: 'Typography' },
    { path: '/foundations', label: 'Foundations' },
    { path: '/buttons', label: 'Buttons' },
    { path: '/badges', label: 'Badges' },
    { path: '/cards', label: 'Cards' },
    { path: '/forms', label: 'Input' },
  ];

  protected readonly themeOptions: { value: Theme; label: string }[] = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];

  protected onThemeChange(event: Event): void {
    this.theme.set((event.target as HTMLSelectElement).value as Theme);
  }
}
