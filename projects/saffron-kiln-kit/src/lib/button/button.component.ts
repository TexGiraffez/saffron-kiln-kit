import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';

export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'link';
export type ButtonFill = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Kit button. Styles come from the global `_buttons.scss`; this component only
 * maps inputs to the class names:
 *
 *   .btn                    control (size, shape, default color, hover)
 *   .btn-{variant}          solid cosmetic         variant="primary"
 *   .btn-outline-{variant}  outline cosmetic       variant="primary" fill="outline"
 *   .btn-ghost-{variant}    ghost cosmetic         variant="primary" fill="ghost"
 *   .btn-link               link cosmetic          variant="link"
 *   sm / lg / xl, block, icon, loading
 *
 * <ui-button>ดูรายละเอียด</ui-button>                                     -> btn
 * <ui-button variant="primary">ใส่ตะกร้า</ui-button>                       -> btn btn-primary
 * <ui-button variant="danger" fill="outline" size="sm">ลบ</ui-button>     -> btn btn-outline-danger sm
 * <ui-button variant="primary" iconOnly ariaLabel="ค้นหา"><ui-icon name="search" /></ui-button>
 * <ui-button variant="primary" type="submit" [loading]="paying()" block>ชำระเงิน</ui-button>
 * <ui-button class="mt-4">ถัดไป</ui-button>   <!-- utilities go on the host -->
 */
@Component({
  selector: 'ui-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // Host display comes from `ui-button { display: inline-block }` in _buttons.scss,
    // so utility classes on the host (mt-4, hidden, flex-1) still override it.
    '[class.block]': 'block()',
  },
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('default');
  readonly fill = input<ButtonFill>('solid');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly block = input(false, { transform: booleanAttribute });
  /** Square icon-only button. Always give it an `ariaLabel`. */
  readonly iconOnly = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string>('');

  /** Cosmetic class: btn-primary, btn-outline-primary, btn-ghost-primary, btn-link, or none. */
  protected readonly cosmetic = computed(() => {
    const variant = this.variant();
    if (variant === 'default') return '';
    if (variant === 'link') return 'btn-link';
    const fill = this.fill();
    return fill === 'solid' ? `btn-${variant}` : `btn-${fill}-${variant}`;
  });

  protected readonly classes = computed(() =>
    [
      'btn',
      this.cosmetic(),
      this.size() !== 'md' ? this.size() : '',
      this.iconOnly() ? 'icon' : '',
      this.block() ? 'block' : '',
      this.loading() ? 'loading' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
