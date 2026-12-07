import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BadgeComponent, ButtonComponent, ButtonFill, ButtonSize, ButtonVariant, IconComponent } from 'saffron-kiln-kit';

interface VariantDemo {
  variant: ButtonVariant;
  label: string;
}

@Component({
  selector: 'app-buttons',
  imports: [ButtonComponent, IconComponent, BadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './buttons.component.html',
})
export class ButtonsComponent {
  protected readonly colors: VariantDemo[] = [
    { variant: 'primary', label: 'ใส่ตะกร้า' },
    { variant: 'secondary', label: 'ส่งฟรี' },
    { variant: 'success', label: 'ยืนยัน' },
    { variant: 'warning', label: 'สั่งจองล่วงหน้า' },
    { variant: 'danger', label: 'ลบสินค้า' },
    { variant: 'info', label: 'ดูวิธีดูแล' },
  ];

  protected readonly fills: { fill: ButtonFill; title: string }[] = [
    { fill: 'solid', title: 'Solid: btn-{color}' },
    { fill: 'outline', title: 'Outline: btn-outline-{color}' },
    { fill: 'ghost', title: 'Ghost: btn-ghost-{color}' },
  ];

  protected readonly sizes: { size: ButtonSize; label: string; searchLabel: string }[] = [
    { size: 'sm', label: 'Small' },
    { size: 'md', label: 'Medium' },
    { size: 'lg', label: 'Large' },
    { size: 'xl', label: 'Extra large' },
  ].map((s) => ({ ...s, size: s.size as ButtonSize, searchLabel: `ค้นหา (${s.label})` }));

  protected readonly paying = signal(false);
  protected readonly cartCount = signal(2);
  protected readonly view = signal<'grid' | 'list'>('grid');

  protected readonly classSample = `<button class="btn btn-primary">ใส่ตะกร้า</button>
<button class="btn btn-outline-secondary sm">ดูคอลเลกชัน</button>
<button class="btn btn-ghost-primary icon" aria-label="ถูกใจ"><ui-icon name="heart" /></button>`;

  protected readonly componentSample = `<ui-button variant="primary">ใส่ตะกร้า</ui-button>
<ui-button variant="secondary" fill="outline" size="sm">ดูคอลเลกชัน</ui-button>
<ui-button variant="primary" fill="ghost" iconOnly ariaLabel="ถูกใจ"><ui-icon name="heart" /></ui-button>
<ui-button variant="primary" [loading]="paying()" block>ชำระเงิน</ui-button>`;

  protected pay(): void {
    this.paying.set(true);
    setTimeout(() => this.paying.set(false), 1600);
  }

  protected addToCart(): void {
    this.cartCount.update((n) => n + 1);
  }
}
