import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ButtonComponent, ButtonFill, ButtonSize, ButtonVariant } from './button.component';

@Component({
  imports: [ButtonComponent],
  template: `
    <ui-button
      [variant]="variant()"
      [fill]="fill()"
      [size]="size()"
      [loading]="loading()"
      [iconOnly]="iconOnly()"
      [block]="block()"
      ariaLabel="label"
      >ใส่ตะกร้า</ui-button
    >
  `,
})
class Host {
  readonly variant = signal<ButtonVariant>('default');
  readonly fill = signal<ButtonFill>('solid');
  readonly size = signal<ButtonSize>('md');
  readonly loading = signal(false);
  readonly iconOnly = signal(false);
  readonly block = signal(false);
}

describe('ButtonComponent', () => {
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

  const button = () => el.querySelector('button')!;

  it('default is just `btn`', async () => {
    await render();
    expect(button().className).toBe('btn');
    expect(button().getAttribute('type')).toBe('button');
    expect(button().textContent).toContain('ใส่ตะกร้า');
  });

  it('maps variant + fill to exactly one cosmetic class', async () => {
    host.variant.set('primary');
    await render();
    expect(button().className).toBe('btn btn-primary');

    host.fill.set('outline');
    host.variant.set('danger');
    await render();
    expect(button().className).toBe('btn btn-outline-danger');

    host.fill.set('ghost');
    host.variant.set('info');
    await render();
    expect(button().className).toBe('btn btn-ghost-info');

    host.variant.set('link');
    await render();
    expect(button().className).toBe('btn btn-link');
  });

  it('adds size, icon and block modifiers; md adds none', async () => {
    host.size.set('sm');
    host.iconOnly.set(true);
    host.block.set(true);
    await render();
    expect(button().classList).toContain('sm');
    expect(button().classList).toContain('icon');
    expect(button().classList).toContain('block');
    expect(el.querySelector('ui-button')!.classList).toContain('block');

    host.size.set('md');
    await render();
    expect(button().classList).not.toContain('md');
  });

  it('loading disables the button, shows a spinner and sets aria-busy', async () => {
    host.loading.set(true);
    await render();
    expect(button().disabled).toBeTrue();
    expect(button().getAttribute('aria-busy')).toBe('true');
    expect(button().querySelector('.spinner')).not.toBeNull();
    expect(button().classList).toContain('loading');
  });

  it('passes the aria-label through', async () => {
    await render();
    expect(button().getAttribute('aria-label')).toBe('label');
  });
});
