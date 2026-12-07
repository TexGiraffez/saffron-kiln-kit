import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BadgeComponent, BadgeTone, BadgeVariant } from './badge.component';

@Component({
  imports: [BadgeComponent],
  template: `
    <ui-badge id="text" [variant]="variant()" [tone]="tone()" [withDot]="withDot()">ส่งฟรี</ui-badge>
    <ui-badge id="count" variant="primary" [count]="count()" [max]="99" label="สินค้าในตะกร้า" />
    <ui-badge id="dot" variant="danger" dot label="มีการแจ้งเตือน" />
  `,
})
class Host {
  readonly variant = signal<BadgeVariant>('default');
  readonly tone = signal<BadgeTone>('solid');
  readonly withDot = signal(false);
  readonly count = signal<number | null>(2);
}

describe('BadgeComponent', () => {
  let host: Host;
  let el: HTMLElement;
  let render: () => Promise<void>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    host = fixture.componentInstance;
    el = fixture.nativeElement;
    render = () => fixture.whenStable();
  });

  const inner = (id: string) => el.querySelector(`#${id} > span`)!;

  it('maps variant + tone to one cosmetic class', async () => {
    await render();
    expect(inner('text').className).toBe('badge');

    host.variant.set('secondary');
    host.tone.set('soft');
    await render();
    expect(inner('text').className).toBe('badge badge-soft-secondary');
    expect(inner('text').textContent).toContain('ส่งฟรี');
  });

  it('adds a leading dot with withDot', async () => {
    host.withDot.set(true);
    await render();
    expect(inner('text').querySelector('.badge-dot')).not.toBeNull();
  });

  it('shows a count, capped at max, with an accessible label', async () => {
    await render();
    expect(inner('count').className).toBe('badge badge-primary count');
    expect(inner('count').textContent).toContain('2');
    expect(inner('count').querySelector('.sr-only')?.textContent).toContain('สินค้าในตะกร้า');

    host.count.set(120);
    await render();
    expect(inner('count').textContent).toContain('99+');
  });

  it('renders a labelled dot-only badge', async () => {
    await render();
    const dot = inner('dot');
    expect([...dot.classList].sort()).toEqual(['badge-danger', 'badge-dot']);
    expect(dot.getAttribute('role')).toBe('img');
    expect(dot.getAttribute('aria-label')).toBe('มีการแจ้งเตือน');
  });
});
