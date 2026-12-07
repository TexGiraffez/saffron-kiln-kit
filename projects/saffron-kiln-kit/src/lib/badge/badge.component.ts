import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';

export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeTone = 'solid' | 'soft';
export type BadgeSize = 'sm' | 'md' | 'lg';

/**
 * Kit badge. Styles come from `_badges.scss`; this maps inputs to classes.
 *
 * <ui-badge variant="secondary" tone="soft">ส่งฟรี</ui-badge>        -> badge badge-soft-secondary
 * <ui-badge variant="primary" [count]="cart()" />                    -> badge badge-primary count  ("99+" past max)
 * <ui-badge variant="success" tone="soft" withDot>มีสินค้า</ui-badge> -> leading status dot
 * <ui-badge variant="danger" dot label="มีการแจ้งเตือน" />            -> dot only, announced by label
 */
@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './badge.component.html',
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');
  readonly tone = input<BadgeTone>('solid');
  readonly size = input<BadgeSize>('md');
  /** Numeric badge. Values above `max` show as `{max}+`. */
  readonly count = input<number | null>(null);
  readonly max = input(99);
  /** Render only a status dot (no text). Give it a `label`. */
  readonly dot = input(false, { transform: booleanAttribute });
  /** Leading status dot before the text. */
  readonly withDot = input(false, { transform: booleanAttribute });
  /** Accessible text: for a dot-only badge, or to describe a count ("2 items in cart"). */
  readonly label = input<string>('');

  protected readonly cosmetic = computed(() => {
    const variant = this.variant();
    if (variant === 'default') return '';
    return this.tone() === 'soft' ? `badge-soft-${variant}` : `badge-${variant}`;
  });

  protected readonly hasCount = computed(() => this.count() !== null);

  protected readonly countText = computed(() => {
    const count = this.count() ?? 0;
    return count > this.max() ? `${this.max()}+` : `${count}`;
  });

  protected readonly classes = computed(() => {
    const size = this.size() !== 'md' ? this.size() : '';
    if (this.dot()) {
      return ['badge-dot', this.cosmetic(), size === 'lg' ? 'lg' : ''].filter(Boolean).join(' ');
    }
    return ['badge', this.cosmetic(), size, this.hasCount() ? 'count' : ''].filter(Boolean).join(' ');
  });
}
