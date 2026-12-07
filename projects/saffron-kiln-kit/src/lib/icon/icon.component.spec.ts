import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IconComponent } from './icon.component';
import { ICONS } from './icons';

@Component({
  imports: [IconComponent],
  template: `
    <ui-icon id="decorative" name="search" />
    <ui-icon id="labelled" name="bag" label="ตะกร้า" size="lg" />
  `,
})
class Host {}

describe('IconComponent', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('draws the named path with currentColor', () => {
    const svg = el.querySelector('#decorative svg')!;
    expect(svg.getAttribute('stroke')).toBe('currentColor');
    expect(svg.querySelector('path')!.getAttribute('d')).toBe(ICONS.search);
  });

  it('is hidden from screen readers without a label', () => {
    const svg = el.querySelector('#decorative svg')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('role')).toBeNull();
  });

  it('is announced as an image with a label, and takes a size class', () => {
    const host = el.querySelector('#labelled')!;
    const svg = host.querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('ตะกร้า');
    expect(svg.getAttribute('aria-hidden')).toBeNull();
    expect(host.classList).toContain('lg');
  });
});
