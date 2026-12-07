import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CardComponent, CardSize, CardVariant } from './card.component';

@Component({
  imports: [CardComponent],
  template: `
    <ui-card class="mt-4" [variant]="variant()" [size]="size()" [interactive]="interactive()">
      <div class="card-body">แจกันเซลาดอน</div>
    </ui-card>
  `,
})
class Host {
  readonly variant = signal<CardVariant>('outlined');
  readonly size = signal<CardSize>('md');
  readonly interactive = signal(false);
}

describe('CardComponent', () => {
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

  const card = () => el.querySelector('ui-card')!;

  it('is the card itself and keeps utility classes from the consumer', async () => {
    await render();
    expect(card().classList).toContain('card');
    expect(card().classList).toContain('mt-4');
    expect(card().querySelector('.card-body')?.textContent).toContain('แจกันเซลาดอน');
  });

  it('maps variant, size and interactive to modifiers', async () => {
    host.variant.set('tonal');
    host.size.set('lg');
    host.interactive.set(true);
    await render();
    expect(card().classList).toContain('tonal');
    expect(card().classList).toContain('lg');
    expect(card().classList).toContain('interactive');

    host.variant.set('elevated');
    await render();
    expect(card().classList).toContain('elevated');
    expect(card().classList).not.toContain('tonal');
  });
});
