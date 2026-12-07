import { ChangeDetectionStrategy, Component } from '@angular/core';

interface TypeStyle {
  name: string;
  font: string;
  spec: string;
  sample: string;
  /** Showcase-only class that applies the style (see typography.component.scss). */
  cls: string;
}

function style(name: string, font: string, spec: string, sample: string): TypeStyle {
  return { name, font, spec, sample, cls: `specimen-text specimen-${name}` };
}

@Component({
  selector: 'app-typography',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './typography.component.html',
  styleUrl: './typography.component.scss',
})
export class TypographyComponent {
  protected readonly fonts = [
    { role: '--font-display', family: 'Crimson Pro', use: 'Collection titles, hero headlines', cls: 'font-sample font-display' },
    { role: '--font-body', family: 'Commissioner', use: 'Descriptions, navigation, controls', cls: 'font-sample font-body' },
    { role: '--font-mono', family: 'Source Code Pro', use: 'Prices, SKUs, inventory counts', cls: 'font-sample font-mono' },
  ];

  protected readonly styles: TypeStyle[] = [
    style('display-lg', 'Crimson Pro', '48/54 · 600 · −0.5 (mobile 32/38)', 'Kiln-fired, hand-thrown — เซรามิกเผาด้วยมือ'),
    style('headline-lg', 'Crimson Pro', '34/40 · 600 · −0.25 (mobile 26/32)', 'The Monsoon Collection — คอลเลกชันฤดูฝน'),
    style('headline-md', 'Crimson Pro', '24/30 · 600', 'Stoneware for slow mornings — จานชามสำหรับเช้าที่ไม่เร่งรีบ'),
    style('title-lg', 'Commissioner', '18/26 · 600', 'Speckled celadon mug — แก้วเซลาดอนลายจุด'),
    style('title-md', 'Commissioner', '16/24 · 600', 'Free shipping over ฿1,500 — ส่งฟรีเมื่อซื้อครบ ฿1,500'),
    style('body-lg', 'Commissioner', '16/24 · 400', 'Each piece is wheel-thrown in our Chiang Mai studio and fired twice, so no two glazes settle the same way. ทุกชิ้นขึ้นรูปด้วยแป้นหมุนที่สตูดิโอเชียงใหม่'),
    style('body-md', 'Commissioner', '14/21 · 400', 'Dishwasher safe. Hand-wash recommended to keep the glaze bright. ล้างด้วยมือเพื่อรักษาสีเคลือบ'),
    style('label-lg', 'Commissioner', '14/20 · 600 · +0.1', 'ใส่ตะกร้า · ดูคอลเลกชัน · ชำระเงิน'),
    style('label-sm', 'Commissioner', '12/16 · 500 · +0.2', 'In stock · เหลือ 3 ชิ้น'),
    style('mono-md', 'Source Code Pro', '14/20 · 600', '฿1,290.00 · SK-CER-0142 · 0123456789'),
  ];
}
