import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICONS, IconName } from './icons';

export type IconSize = 'sm' | 'md' | 'lg';

/**
 * Inline SVG icon that takes the current text color.
 * Sized in `em`, so it scales with the surrounding text (styles in _icons.scss).
 *
 *   <ui-icon name="search" />                      decorative (aria-hidden)
 *   <ui-icon name="bag" label="ตะกร้า" />           meaningful (role="img")
 *   <ui-icon name="heart" size="lg" />
 */
@Component({
  selector: 'ui-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.sm]': "size() === 'sm'",
    '[class.lg]': "size() === 'lg'",
  },
  templateUrl: './icon.component.html',
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input<IconSize>('md');
  /** Accessible name. Leave empty when the icon is decorative (next to visible text). */
  readonly label = input<string>('');

  protected readonly path = computed(() => ICONS[this.name()]);
}
