import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { BadgeComponent, BadgeVariant, ButtonComponent, ButtonVariant, CardComponent, IconComponent } from 'saffron-kiln-kit';

interface Product {
  id: string;
  name: string;
  material: string;
  image: string;
  price: string;
  was?: string;
  tag?: { label: string; variant: BadgeVariant };
}

@Component({
  selector: 'app-cards',
  imports: [CardComponent, ButtonComponent, BadgeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cards.component.html',
})
export class CardsComponent {
  private readonly products: Product[] = [
    {
      id: 'sk-cer-0142',
      name: 'แจกันเซลาดอน',
      material: 'Celadon stoneware · 24 cm',
      image: 'demo/vase.svg',
      price: '฿1,290',
      tag: { label: 'ส่งฟรี', variant: 'secondary' },
    },
    {
      id: 'sk-cer-0087',
      name: 'ชามดินเผาเคลือบสนิม',
      material: 'Iron-glaze terracotta · 18 cm',
      image: 'demo/bowl.svg',
      price: '฿890',
      was: '฿1,090',
      tag: { label: 'ลด 18%', variant: 'danger' },
    },
    {
      id: 'sk-cer-0203',
      name: 'แก้วกาแฟลายจุด',
      material: 'Speckled stoneware · 300 ml',
      image: 'demo/mug.svg',
      price: '฿450',
    },
    {
      id: 'sk-lin-0019',
      name: 'ถุงผ้าลินินทอมือ',
      material: 'Hand-woven linen · natural',
      image: 'demo/linen.svg',
      price: '฿690',
      tag: { label: 'ใหม่', variant: 'primary' },
    },
  ];

  private readonly saved = signal<ReadonlySet<string>>(new Set());

  /** Products plus their wishlist button state. */
  protected readonly cards = computed(() =>
    this.products.map((p) => {
      const saved = this.saved().has(p.id);
      return {
        ...p,
        saveVariant: (saved ? 'primary' : 'default') as ButtonVariant,
        saveLabel: saved ? 'นำออกจากรายการที่ถูกใจ' : 'เพิ่มในรายการที่ถูกใจ',
      };
    }),
  );

  protected toggleSaved(id: string): void {
    this.saved.update((set) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  protected readonly classSample = `<article class="card tonal interactive">
  <div class="card-media">
    <img src="vase.jpg" alt="แจกันเซลาดอน" />
    <span class="card-badge badge badge-soft-secondary">ส่งฟรี</span>
  </div>
  <div class="card-body">
    <h3 class="card-title"><a class="card-link" href="/p/sk-cer-0142">แจกันเซลาดอน</a></h3>
    <p class="card-subtitle">Celadon stoneware · 24 cm</p>
    <span class="price">฿1,290</span>
  </div>
</article>`;
}
