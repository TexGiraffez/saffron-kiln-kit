import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

export type CardVariant = 'outlined' | 'tonal' | 'elevated';
export type CardSize = 'sm' | 'md' | 'lg';

/**
 * Kit card. The host element IS the card (no wrapper div), so the parts
 * (card-media, card-body, card-footer …) are plain classes in projected content.
 *
 * <ui-card variant="tonal" interactive>
 *   <div class="card-media"><img src="…" alt="แจกันเซลาดอน" /></div>
 *   <div class="card-body">
 *     <h3 class="card-title"><a class="card-link" href="/p/1">แจกันเซลาดอน</a></h3>
 *     <span class="price">฿1,290</span>
 *   </div>
 * </ui-card>
 */
@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'card',
    '[class.tonal]': "variant() === 'tonal'",
    '[class.elevated]': "variant() === 'elevated'",
    '[class.interactive]': 'interactive()',
    '[class.sm]': "size() === 'sm'",
    '[class.lg]': "size() === 'lg'",
  },
  templateUrl: './card.component.html',
})
export class CardComponent {
  readonly variant = input<CardVariant>('outlined');
  readonly size = input<CardSize>('md');
  /** Hover feedback for a clickable card. Put `.card-link` on the title link. */
  readonly interactive = input(false, { transform: booleanAttribute });
}
