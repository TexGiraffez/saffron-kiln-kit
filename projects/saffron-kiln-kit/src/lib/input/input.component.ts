import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';

export type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';
export type InputSize = 'sm' | 'md' | 'lg' | 'xl';

let nextId = 0;

/**
 * Text field with label, hint, error and optional icon. Works with
 * `formControlName`, `[formControl]` and `ngModel` (ControlValueAccessor).
 *
 * <ui-input label="อีเมล" type="email" icon="mail" hint="เราจะส่งใบเสร็จไปที่อีเมลนี้"
 *           formControlName="email" [error]="emailError()" />
 *
 * Invalid state (`invalid` class + aria-invalid) turns on when:
 *   - the bound form control is invalid and has been touched, or
 *   - an `error` message is given, or
 *   - `invalid` is set.
 */
@Component({
  selector: 'ui-input',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './input.component.html',
})
export class InputComponent implements ControlValueAccessor, OnInit {
  readonly label = input<string>('');
  readonly hint = input<string>('');
  /** Validation message. Shown under the control; also marks it invalid. */
  readonly error = input<string>('');
  readonly type = input<InputType>('text');
  readonly size = input<InputSize>('md');
  readonly placeholder = input<string>('');
  readonly icon = input<IconName | null>(null);
  /** Put the icon after the text instead of before it. */
  readonly iconEnd = input(false, { transform: booleanAttribute });
  readonly autocomplete = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly id = input<string>('');
  readonly required = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });

  private readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly destroyRef = inject(DestroyRef);
  private readonly autoId = `ui-input-${++nextId}`;

  protected readonly value = signal('');
  private readonly disabledByForm = signal(false);
  private readonly controlInvalid = signal(false);

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly inputId = computed(() => this.id() || this.autoId);
  protected readonly hintId = computed(() => `${this.inputId()}-hint`);
  protected readonly errorId = computed(() => `${this.inputId()}-error`);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());
  protected readonly isInvalid = computed(
    () => this.invalid() || !!this.error() || this.controlInvalid(),
  );
  protected readonly startIcon = computed(() => (this.iconEnd() ? null : this.icon()));
  protected readonly endIcon = computed(() => (this.iconEnd() ? this.icon() : null));
  protected readonly describedBy = computed(() => {
    if (this.error()) return this.errorId();
    if (this.hint()) return this.hintId();
    return null;
  });

  protected readonly controlClasses = computed(() =>
    [
      'form-control',
      this.size() !== 'md' ? this.size() : '',
      this.isInvalid() ? 'invalid' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  constructor() {
    // Register as the control's value accessor without NG_VALUE_ACCESSOR,
    // so the component can also read the control's validity.
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  ngOnInit(): void {
    const control = this.ngControl?.control;
    if (!control) return;
    const sync = () => this.controlInvalid.set(control.invalid && (control.touched || control.dirty));
    sync();
    control.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(sync);
  }

  // ---------- ControlValueAccessor ----------
  writeValue(value: unknown): void {
    this.value.set(value == null ? '' : String(value));
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledByForm.set(isDisabled);
  }

  // ---------- Template events ----------
  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
    this.onChange(value);
  }

  protected onBlur(): void {
    this.onTouched();
  }
}
