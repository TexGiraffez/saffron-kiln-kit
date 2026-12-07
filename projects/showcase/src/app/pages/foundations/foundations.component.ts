import { ChangeDetectionStrategy, Component } from '@angular/core';

const v = (name: string) => `var(${name})`;

@Component({
  selector: 'app-foundations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './foundations.component.html',
  styleUrl: './foundations.component.scss',
})
export class FoundationsComponent {
  protected readonly spaces = [
    { n: 1, px: 4, note: 'half-step: badge and icon pairings' },
    { n: 2, px: 8, note: 'gutter-sm' },
    { n: 3, px: 12, note: '' },
    { n: 4, px: 16, note: 'gutter-md · mobile page margin' },
    { n: 5, px: 20, note: '' },
    { n: 6, px: 24, note: 'gutter-lg · desktop page margin and grid gutter' },
    { n: 8, px: 32, note: 'gutter-xl' },
    { n: 10, px: 40, note: '' },
    { n: 12, px: 48, note: 'section break' },
  ].map((s) => ({ ...s, token: `--space-${s.n}`, width: v(`--space-${s.n}`) }));

  protected readonly radii = [
    { token: '--radius-sm', px: '6px', use: 'Small chips, swatches' },
    { token: '--radius', px: '10px', use: 'Buttons, inputs' },
    { token: '--radius-md', px: '12px', use: 'Large controls, menus' },
    { token: '--radius-lg', px: '16px', use: 'Product cards' },
    { token: '--radius-xl', px: '24px', use: 'Hero tiles, sheets' },
    { token: '--radius-full', px: '9999px', use: 'Pills, badges' },
  ].map((r) => ({ ...r, value: v(r.token) }));

  protected readonly motions = [
    { token: '--motion-state', spec: '120ms ease-out', use: 'Hover, press, swatch change' },
    { token: '--motion-enter', spec: '260ms cubic-bezier(0.2, 0, 0, 1)', use: 'Drawers, quick-view sheets in' },
    { token: '--motion-exit', spec: '160ms cubic-bezier(0.3, 0, 1, 1)', use: 'Drawers, sheets out' },
  ].map((m) => ({ ...m, value: `left ${v(m.token)}` }));

  protected readonly columns = Array.from({ length: 12 }, (_, i) => i + 1);
}
