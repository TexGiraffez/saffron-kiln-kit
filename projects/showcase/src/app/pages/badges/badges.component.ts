import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BadgeComponent, BadgeVariant, ButtonComponent, IconComponent } from 'saffron-kiln-kit';

@Component({
  selector: 'app-badges',
  imports: [BadgeComponent, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './badges.component.html',
})
export class BadgesComponent {
  protected readonly colors: { variant: BadgeVariant; label: string }[] = [
    { variant: 'primary', label: 'ใหม่' },
    { variant: 'secondary', label: 'ส่งฟรี' },
    { variant: 'success', label: 'มีสินค้า' },
    { variant: 'warning', label: 'เหลือน้อย' },
    { variant: 'danger', label: 'ลด 20%' },
    { variant: 'info', label: 'พรีออเดอร์' },
  ];

  protected readonly counts = [1, 12, 120];

  protected readonly stock: { variant: BadgeVariant; label: string }[] = [
    { variant: 'success', label: 'มีสินค้า' },
    { variant: 'warning', label: 'เหลือ 3 ชิ้น' },
    { variant: 'danger', label: 'สินค้าหมด' },
    { variant: 'info', label: 'เข้าใหม่ 12 ธ.ค.' },
  ];

  protected readonly classSample = `<span class="badge badge-soft-secondary">ส่งฟรี</span>
<span class="badge badge-primary count">2</span>
<span class="badge badge-soft-success"><span class="badge-dot"></span> มีสินค้า</span>
<span class="badge-anchor">
  <button class="btn icon" aria-label="ตะกร้า"><ui-icon name="bag" /></button>
  <span class="badge badge-primary count sm">2</span>
</span>`;

  protected readonly componentSample = `<ui-badge variant="secondary" tone="soft">ส่งฟรี</ui-badge>
<ui-badge variant="primary" [count]="cart()" label="ชิ้นในตะกร้า" />
<ui-badge variant="success" tone="soft" withDot>มีสินค้า</ui-badge>
<ui-badge variant="danger" dot label="มีการแจ้งเตือน" />`;
}
