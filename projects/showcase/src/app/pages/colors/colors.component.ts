import { ChangeDetectionStrategy, Component } from '@angular/core';

interface RoleToken {
  name: string;
  use: string;
  value: string;
}

interface StatusColor {
  name: string;
  note: string;
  solid: string;
  hover: string;
  on: string;
  soft: string;
  onSoft: string;
}

const v = (name: string) => `var(${name})`;

function role(name: string, use: string): RoleToken {
  return { name: `--color-${name}`, use, value: v(`--color-${name}`) };
}

function status(name: string, note: string): StatusColor {
  return {
    name,
    note,
    solid: v(`--color-${name}`),
    hover: v(`--color-${name}-hover`),
    on: v(`--color-on-${name}`),
    soft: v(`--color-${name}-soft`),
    onSoft: v(`--color-on-${name}-soft`),
  };
}

/** Swatch values are CSS variables, so every tile switches with the theme. */
@Component({
  selector: 'app-colors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './colors.component.html',
  styleUrl: './colors.component.scss',
})
export class ColorsComponent {
  protected readonly surfaces: RoleToken[] = [
    role('bg', 'Page background'),
    role('surface', 'Cards, inputs, default button'),
    role('surface-tonal', 'Product cards, tinted panels'),
    role('surface-hover', 'Hover on a surface'),
    role('surface-inverse', 'Toasts, tooltips'),
  ];

  protected readonly inks: RoleToken[] = [
    role('text', 'Normal text'),
    role('text-muted', 'Hints, placeholders, secondary text'),
    role('border', 'Dividers, card edges'),
    role('border-strong', 'Input edges (3:1)'),
    role('focus', 'Focus ring'),
  ];

  protected readonly statuses: StatusColor[] = [
    status('primary', 'Saffron Kiln: main actions, brand'),
    status('secondary', 'Olive Moss: free shipping, sustainability'),
    status('success', 'Kit addition: in stock, order placed'),
    status('warning', 'Kit addition: low stock, delays'),
    status('danger', 'Spec error: sold out, validation'),
    status('info', 'Spec tertiary: notices, links to help'),
  ];

  protected readonly kilnPalette: { name: string; value: string }[] = [
    'primary', 'on-primary', 'primary-container', 'on-primary-container',
    'secondary', 'on-secondary', 'secondary-container', 'on-secondary-container',
    'tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container',
    'error', 'on-error', 'error-container', 'on-error-container',
    'surface-dim', 'surface', 'surface-bright', 'surface-variant',
    'surface-container-lowest', 'surface-container-low', 'surface-container',
    'surface-container-high', 'surface-container-highest',
    'on-surface', 'on-surface-variant', 'outline', 'outline-variant',
    'inverse-surface', 'inverse-on-surface', 'inverse-primary',
  ].map((n) => ({ name: `--kiln-${n}`, value: v(`--kiln-${n}`) }));
}
