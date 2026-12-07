import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent, IconComponent, InputComponent, InputSize } from 'saffron-kiln-kit';

@Component({
  selector: 'app-forms',
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './forms.component.html',
})
export class FormsComponent {
  protected readonly sizes: { size: InputSize; label: string }[] = [
    { size: 'sm', label: 'Small · 32px' },
    { size: 'md', label: 'Medium · 40px' },
    { size: 'lg', label: 'Large · 48px' },
    { size: 'xl', label: 'Extra large · 56px' },
  ];

  // ---------- Checkout contact form ----------
  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(/^0\d{8,9}$/)],
    }),
    note: new FormControl('', { nonNullable: true }),
  });

  /** Re-reads form state on every value / status / touched change. */
  private readonly formEvent = toSignal(this.form.events, { initialValue: null });

  protected readonly nameError = computed(() => {
    this.formEvent();
    const c = this.form.controls.name;
    return c.touched && c.hasError('required') ? 'กรุณากรอกชื่อผู้รับ' : '';
  });

  protected readonly emailError = computed(() => {
    this.formEvent();
    const c = this.form.controls.email;
    if (!c.touched) return '';
    if (c.hasError('required')) return 'กรุณากรอกอีเมล';
    if (c.hasError('email')) return 'รูปแบบอีเมลไม่ถูกต้อง';
    return '';
  });

  protected readonly phoneError = computed(() => {
    this.formEvent();
    const c = this.form.controls.phone;
    return c.touched && c.hasError('pattern') ? 'เบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0' : '';
  });

  protected readonly formValue = computed(() => {
    this.formEvent();
    return JSON.stringify(this.form.getRawValue(), null, 2);
  });

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);

  protected submit(): void {
    this.submitted.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 1200);
  }

  protected reset(): void {
    this.form.reset();
    this.submitted.set(false);
  }

  protected readonly classSample = `<div class="form-group">
  <label class="form-label" for="email">อีเมล</label>
  <div class="input-group">
    <ui-icon class="input-group-icon" name="mail" />
    <input id="email" class="form-control" type="email" aria-describedby="email-hint" />
  </div>
  <small id="email-hint" class="form-hint">เราจะส่งใบเสร็จไปที่อีเมลนี้</small>
</div>`;

  protected readonly componentSample = `<ui-input label="อีเมล" type="email" icon="mail"
          hint="เราจะส่งใบเสร็จไปที่อีเมลนี้"
          formControlName="email" [error]="emailError()" />`;
}
