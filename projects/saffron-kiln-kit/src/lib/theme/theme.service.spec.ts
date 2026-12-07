import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;

  function create(): ThemeService {
    const service = TestBed.inject(ThemeService);
    TestBed.tick(); // run the effect that writes the class
    return service;
  }

  beforeEach(() => {
    localStorage.removeItem('theme');
    root.classList.remove('light', 'dark');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  });

  afterEach(() => {
    localStorage.removeItem('theme');
    root.classList.remove('light', 'dark');
  });

  it('follows the OS by default: no class on <html>', () => {
    const theme = create();
    expect(theme.theme()).toBe('system');
    expect(root.classList.contains('light')).toBeFalse();
    expect(root.classList.contains('dark')).toBeFalse();
  });

  it('set("dark") puts only `dark` on <html> and remembers it', () => {
    const theme = create();
    theme.set('dark');
    TestBed.tick();
    expect(root.classList.contains('dark')).toBeTrue();
    expect(root.classList.contains('light')).toBeFalse();
    expect(theme.isDark()).toBeTrue();
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('toggle() switches between light and dark', () => {
    const theme = create();
    theme.set('light');
    TestBed.tick();
    theme.toggle();
    TestBed.tick();
    expect(theme.theme()).toBe('dark');
    theme.toggle();
    TestBed.tick();
    expect(theme.theme()).toBe('light');
    expect(root.classList.contains('light')).toBeTrue();
  });

  it('set("system") clears the class and the saved choice', () => {
    const theme = create();
    theme.set('dark');
    TestBed.tick();
    theme.set('system');
    TestBed.tick();
    expect(root.classList.contains('dark')).toBeFalse();
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('restores a saved choice', () => {
    localStorage.setItem('theme', 'light');
    const theme = create();
    expect(theme.theme()).toBe('light');
    expect(root.classList.contains('light')).toBeTrue();
  });
});
