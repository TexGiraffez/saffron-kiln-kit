import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from './input.component';

@Component({
  imports: [InputComponent, ReactiveFormsModule],
  template: `
    <ui-input
      label="อีเมล"
      type="email"
      icon="mail"
      hint="เราจะส่งใบเสร็จไปที่อีเมลนี้"
      [error]="error()"
      [formControl]="email"
    />
  `,
})
class ReactiveHost {
  readonly email = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly error = signal('');
}

@Component({
  imports: [InputComponent, FormsModule],
  template: `<ui-input label="ชื่อ" [(ngModel)]="name" size="lg" />`,
})
class ModelHost {
  name = 'มะลิ';
}

describe('InputComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  });

  describe('with a reactive form control', () => {
    let host: ReactiveHost;
    let el: HTMLElement;
    let render: () => Promise<void>;

    beforeEach(async () => {
      const fixture = TestBed.createComponent(ReactiveHost);
      host = fixture.componentInstance;
      el = fixture.nativeElement;
      render = () => fixture.whenStable();
      await render();
    });

    const field = () => el.querySelector('input')!;

    it('links the label to the input and the hint via aria-describedby', () => {
      const label = el.querySelector('label')!;
      expect(label.textContent).toContain('อีเมล');
      expect(label.htmlFor).toBe(field().id);
      const hint = el.querySelector('.form-hint')!;
      expect(field().getAttribute('aria-describedby')).toBe(hint.id);
    });

    it('renders the start icon and form-control class', () => {
      expect(el.querySelector('.input-group-icon')).not.toBeNull();
      expect(field().className).toBe('form-control');
      expect(field().type).toBe('email');
    });

    it('writes control values into the field', async () => {
      host.email.setValue('mali@example.com');
      await render();
      expect(field().value).toBe('mali@example.com');
    });

    it('pushes typed values to the control', () => {
      field().value = 'kiln@example.com';
      field().dispatchEvent(new Event('input'));
      expect(host.email.value).toBe('kiln@example.com');
    });

    it('marks invalid only after the control is touched', async () => {
      expect(field().classList).not.toContain('invalid');

      field().dispatchEvent(new Event('blur'));
      await render();
      expect(host.email.touched).toBeTrue();
      expect(field().classList).toContain('invalid');
      expect(field().getAttribute('aria-invalid')).toBe('true');

      host.email.setValue('ok@example.com');
      await render();
      expect(field().classList).not.toContain('invalid');
    });

    it('shows an error message, marks invalid and describes the field with it', async () => {
      host.error.set('กรุณากรอกอีเมล');
      await render();
      const error = el.querySelector('.form-error')!;
      expect(error.textContent).toContain('กรุณากรอกอีเมล');
      expect(el.querySelector('.form-hint')).toBeNull();
      expect(field().classList).toContain('invalid');
      expect(field().getAttribute('aria-describedby')).toBe(error.id);
    });

    it('follows the control disabled state', async () => {
      host.email.disable();
      await render();
      expect(field().disabled).toBeTrue();
    });
  });

  describe('with ngModel', () => {
    it('reads and writes the model, with a size class', async () => {
      const fixture = TestBed.createComponent(ModelHost);
      const el: HTMLElement = fixture.nativeElement;
      await fixture.whenStable();
      const field = el.querySelector('input')!;
      expect(field.value).toBe('มะลิ');
      expect(field.className).toBe('form-control lg');

      field.value = 'ดาว';
      field.dispatchEvent(new Event('input'));
      expect(fixture.componentInstance.name).toBe('ดาว');
    });
  });
});
