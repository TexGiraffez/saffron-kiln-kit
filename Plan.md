# Saffron Kiln Kit — Build Plan

An Angular 20 UI kit library that implements the **Saffron Kiln** design system
(`../saffron-kiln-color-themes/saffron_kiln_design_system.md`) following the
**angular-ui-kit-creator-rules** skill.

- Plain SCSS, named classes, hand-written utilities. **No Tailwind.**
- Light/dark switched by one class on `<html>` (`light` / `dark`, none = follow OS).
- Standalone, OnPush components with `templateUrl`, signal inputs and `computed()` classes.

---

## 1. Sources & how we resolve conflicts

| Source | Role |
|---|---|
| `saffron_kiln_design_system.md` | **Source of truth** for color, typography, spacing, radius, motion, voice |
| `saffron_kiln_modern_editorial_storefront/code.html` | Layout/feel reference only (desktop) |
| `saffron_kiln_modern_mobile_storefront/code.html` | Layout/feel reference only (mobile) |
| `angular-ui-kit-creator-rules` skill | Source of truth for code structure, class naming, theming mechanics |

Known gaps in the sources:

1. The spec points to `components/badge.html`, `button.html`, `card.html`, `input-field.html`. **This folder does not exist.** Components are designed from the spec + mockups.
2. Mockups use other fonts (Plus Jakarta Sans / Instrument Serif / JetBrains Mono), a simplified palette (`#8C3B00`, `#FAF6F2` …), pill-shaped buttons and Tailwind. **Ignored where they conflict with the spec.**
3. Crimson Pro and Commissioner have no Thai glyphs → Thai fallbacks are added to the font stacks.
4. Spec has no `success` / `warning` colors → new tokens are proposed (Section 3.2).

---

## 2. Decisions (defaults — change any before Phase 0 starts)

| # | Decision | Default |
|---|---|---|
| D1 | Spec vs. mockups | Spec wins on tokens, fonts, radius |
| D2 | Component selector prefix | `ui-` (workspace prefix): `<ui-button>`. CSS classes stay unprefixed (`btn`, `card`) |
| D3 | File naming | Skill convention: `button.component.ts / .html / .scss`, class `ButtonComponent` |
| D4 | Token layers | Layer 1 `--kiln-*` = exact spec palette. Layer 2 `--color-*` = skill role tokens mapped onto layer 1 |
| D5 | Status colors | primary = Saffron, secondary = Olive Moss, danger = error, info = tertiary blue, success + warning = new tokens |
| D6 | Fonts | Kit defines font stacks only; consumer loads fonts (Google Fonts `<link>` documented in README). Thai fallbacks: Noto Serif Thai / Noto Sans Thai |
| D7 | Icons | Inline SVG with `currentColor` (skill rule 9). No icon font dependency in the kit |
| D8 | Packaging | Library ships its global SCSS as `saffron-kiln-kit/styles/*`; components from `saffron-kiln-kit` |
| D9 | Dev playground | New `showcase` app in this workspace, imports the library from source |
| D10 | Button shape | `--radius` (10px) per spec; `pill` shape only for category/promo pills and badges |

---

## 3. Design tokens (`_tokens.scss`)

Only `_tokens.scss` knows about themes. It contains two mixins, `light-colors` and
`dark-colors`; both define **every** color token (layer 1 and layer 2).

### 3.1 Layer 1 — spec palette (`--kiln-*`)

Copied 1:1 from the spec YAML, both themes:

`--kiln-primary`, `--kiln-on-primary`, `--kiln-primary-container`, `--kiln-on-primary-container`,
same for `secondary`, `tertiary`, `error`,
`--kiln-background`, `--kiln-on-background`, `--kiln-surface`, `--kiln-surface-dim`, `--kiln-surface-bright`,
`--kiln-surface-container-lowest … -highest`, `--kiln-on-surface`, `--kiln-surface-variant`,
`--kiln-on-surface-variant`, `--kiln-outline`, `--kiln-outline-variant`,
`--kiln-inverse-surface`, `--kiln-inverse-on-surface`, `--kiln-inverse-primary`, `--kiln-shadow`, `--kiln-scrim`.

Components **never** read `--kiln-*` directly — only layer 2.

### 3.2 Layer 2 — role tokens (`--color-*`) used by components

| Token | Light | Dark |
|---|---|---|
| `--color-bg` | surface `#FFF8F5` | surface `#17130F` |
| `--color-surface` | surface-container-lowest `#FFFFFF` | surface-container-low `#1F1B17` |
| `--color-surface-tonal` | surface-container-low `#FCF2EB` | surface-container `#231F1B` |
| `--color-surface-hover` | surface-container-high `#F0E6E0` | surface-container-high `#2E2925` |
| `--color-text` | on-surface `#1F1B17` | on-surface `#EAE1DA` |
| `--color-text-muted` | on-surface-variant `#554339` | on-surface-variant `#DCC1B4` |
| `--color-text-inverse` | on-primary `#FFFFFF` | on-primary `#542200` |
| `--color-border` | outline-variant `#DCC1B4` | outline-variant `#554339` |
| `--color-border-strong` (inputs, 3:1) | outline `#887368` | outline `#A38C80` |
| `--color-focus` | `#903F00` | `#FFB68E` |
| `--color-scrim` | scrim at 40% | scrim at 60% |
| `--shadow` | very soft (tonal layering first) | slightly darker |

Brand / status colors — each gets `--color-{name}`, `--color-{name}-hover`,
`--color-on-{name}` (text on solid), `--color-{name}-soft` + `--color-on-{name}-soft` (tinted badges/alerts):

| Name | Light solid / on | Dark solid / on | Soft (light / dark) |
|---|---|---|---|
| `primary` | `#903F00` / `#FFFFFF`, hover `#6C2D00` | `#FFB68E` / `#542200`, hover lighter step* | surface-variant `#F9DDD0` / primary-container `#903F00` |
| `secondary` | `#456818` / `#FFFFFF`, hover darker step* | `#AAD377` / `#1F3700` | `#C2ED8D`+`#496C1C` / `#315200`+`#9CC56A` |
| `danger` | `#BA1A1A` / `#FFFFFF` | `#FFB4AB` / `#690005` | `#FFDAD6`+`#93000A` / `#93000A`+`#FFDAD6` |
| `info` | `#00407C` / `#FFFFFF` | `#A7C8FF` / `#003061` | `#0457A5`+`#B3CFFF` (both) |
| `success` | new green* | new green* | derived* |
| `warning` | new amber* | new amber* | derived* |

\* = values not in the spec. Proposed in Phase 1 and must pass the contrast check (4.5:1 text, 3:1 UI) in both themes.

> Extension to the skill: the skill's single `--color-text-inverse` can't work in dark mode here
> (each dark solid needs its own dark "on" color), so `_buttons.scss` reads `--color-on-{name}`.
> `$btn-colors` still generates solid / outline / ghost from the list.

### 3.3 Theme-free tokens

| Group | Tokens |
|---|---|
| Spacing (skill scale ⊇ spec) | `--space-0 … --space-12` (4, 8, 12, 16, 20, 24, 32, 40, 48 px) |
| Layout | `--container-max: 1200px`, `--gutter: var(--space-6)`, `--section: var(--space-12)`, `--page-margin: 24px` (16px < 768px) |
| Radius | `--radius-sm: 6px`, `--radius: 10px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-xl: 24px`, `--radius-full: 9999px` |
| Font families | `--font-display: "Crimson Pro", "Noto Serif Thai", Georgia, serif` · `--font-body: "Commissioner", "Noto Sans Thai", system-ui, sans-serif` · `--font-mono: "Source Code Pro", ui-monospace, monospace` |
| Control font sizes (skill) | `--font-xs 12px`, `--font-sm 14px`, `--font-md 16px`, `--font-lg 18px`, `--font-xl 20px` |
| Type scale (spec) | `--type-{style}-size / -line / -weight / -tracking` for display-lg, headline-lg, headline-md, title-lg, title-md, body-lg, body-md, label-lg, label-sm, mono-md (+ mobile values for display-lg, headline-lg) |
| Motion | `--motion-state: 120ms ease-out`, `--motion-enter: 260ms cubic-bezier(0.2,0,0,1)`, `--motion-exit: 160ms cubic-bezier(0.3,0,1,1)` |
| Control heights | `--control-sm 32px`, `--control-md 40px`, `--control-lg 48px`, `--control-xl 56px` |

Breakpoints are SCSS variables (`$bp-md: 768px`, `$bp-lg: 1024px`) since CSS variables can't be used in media queries.

---

## 4. Project structure

```
saffron-kiln-kit/                       (workspace)
  Plan.md
  angular.json                          + showcase app
  tsconfig.json                         paths: saffron-kiln-kit -> library source (dev)
  scripts/
    check-contrast.mjs                  reads token values, checks light + dark pairs
  projects/
    saffron-kiln-kit/                   (library, prefix ui)
      ng-package.json                   assets: src/styles/**/*.scss -> styles/
      package.json                      exports "./styles/*"
      src/
        public-api.ts
        styles/
          _tokens.scss
          _base.scss                    reset, body, h1–h4 type scale, reduced motion
          _layout.scss                  container, grid (12 col)
          _buttons.scss
          _badges.scss
          _cards.scss
          _forms.scss
          …one partial per component family
          _utilities.scss               ALWAYS last
          saffron-kiln.scss             entry: @use all partials in order
        lib/
          theme/theme.service.ts
          button/button.component.{ts,html}
          badge/badge.component.{ts,html}
          card/card.component.{ts,html}
          input/input.component.{ts,html}       (ControlValueAccessor)
          icon/…                                 (Phase 2+, inline SVG set)
    showcase/                           (app — not published)
      src/index.html                    no-flash theme script
      src/styles.scss                   @use library styles
      src/app/pages/                    tokens, typography, buttons, badges, cards, forms …
```

Consumer usage after publish:

```scss
@use 'saffron-kiln-kit/styles/saffron-kiln';
```
```ts
import { ButtonComponent, ThemeService } from 'saffron-kiln-kit';
```

---

## 5. Phases

### Phase 0 — Workspace setup

- [ ] Commit the current scaffold as a baseline (only with your OK).
- [x] Remove the placeholder `SaffronKilnKit` component (it uses inline `template`, which breaks the rules) and empty `public-api.ts`.
- [x] Add `showcase` application (`ng g application showcase --style=scss --ssr=false --routing`). Welcome page replaced with a minimal shell; empty `app.scss` removed.
- [x] Point `tsconfig.json` path `saffron-kiln-kit` at library source for live dev; add `stylePreprocessorOptions.includePaths` so showcase can `@use` library styles.
- [x] Configure `ng-package.json` assets + library `package.json` exports for `styles/` (`saffron-kiln.scss` entry created; partials land in Phase 1).
- [x] Add `npm` scripts: `start` (showcase), `build:lib`, `watch:lib`, `build:showcase`, `test:lib`, `test:showcase`. (`check:contrast` moves to Phase 1 with the script.)
- [x] Verify Tailwind is not present anywhere. (Only optional peer entries of `@angular/build` / `ng-packagr` in the lockfile; not installed.)

**Done when:** `ng serve showcase` and `ng build saffron-kiln-kit` both run clean. ✅ Lib build ships `styles/saffron-kiln.scss` + merged `exports`; showcase builds; tests pass.

### Phase 1 — Foundations

- [ ] `_tokens.scss` with both layers, light + dark mixins, theme switch block (from skill template).
- [ ] Propose `success` / `warning` / hover values; `scripts/check-contrast.mjs` passes for every text/background pair in both themes.
- [ ] `_base.scss`: reset, `body { background: var(--color-bg); color: var(--color-text); font-family: var(--font-body) }`, h1→display-lg, h2→headline-lg, h3→headline-md, h4→title-lg (mobile sizes below `$bp-md`), `prefers-reduced-motion`.
- [ ] Named text classes (not utilities): `price` (mono, `tabular-nums`, ฿), `sku`, `eyebrow`, `lead`.
- [ ] `_layout.scss`: `container` (1200px, page margins), `grid-12` with 24px gutter, `section` spacing.
- [ ] `_utilities.scss` from skill template (spacing numbers on the kit scale).
- [ ] `ThemeService` from skill template + no-flash script in showcase `index.html`.
- [ ] Showcase pages: color tokens (swatches, both themes), typography specimen (Thai + Latin), spacing/radius/motion.

**Done when:** token page looks correct in light, dark and OS-follow modes; contrast script passes.

### Phase 2 — Core components (the four in the spec)

Each = global partial + `ui-*` component + showcase page + unit spec.

| Component | Classes | `ui-*` inputs | Covers spec sticker |
|---|---|---|---|
| **Button** `ui-button` | `btn`, `btn-{c}`, `btn-outline-{c}`, `btn-ghost-{c}`, `btn-link`; modifiers `sm lg xl block icon loading active disabled` | `variant`, `fill`, `size`, `type`, `disabled`, `loading`, `block`, `iconOnly`, `ariaLabel` | `button-primary`, `button-icon`, `button-with-icon` |
| **Badge** `ui-badge` | `badge`, `badge-{c}`, `badge-soft-{c}`, `badge-dot`; `pill` shape; `sm lg` | `variant`, `tone` (solid/soft), `dot`, `count`, `max` (→ `99+`) | `badge-numeric`, `badge-dot` |
| **Card** `ui-card` | `card`, `card-media`, `card-header`, `card-body`, `card-footer`, `card-actions`; modifiers `tonal`, `elevated`, `interactive` | `variant` (plain / tonal / elevated), `interactive` | `card-elevated`, `card-action`, `card-interactive(-2)` |
| **Input field** `ui-input` | `form-group`, `form-label`, `form-control`, `form-hint`, `form-error`, `input-group`, `input-group-icon`; `sm lg xl`, `invalid`, `disabled` | `label`, `hint`, `error`, `type`, `size`, `placeholder`, icon slot; implements `ControlValueAccessor` | `input-field-text`, `input-field-icon` |

Rules applied: buttons/inputs `--radius` (10–12px), cards `--radius-lg`, badges `--radius-full`;
120ms state transitions; 1px `--color-border` only on interactive edges; visible `:focus-visible` ring;
Thai labels in showcase (`ใส่ตะกร้า`, `ดูคอลเลกชัน`, `ชำระเงิน`).

**Done when:** all four work in both themes, keyboard accessible, unit specs pass (class mapping, CVA with reactive forms + `ngModel`, invalid state).

### Phase 3 — Form controls

`check-control`, `radio-control`, `switch-control`, `form-control` for `select` / `textarea`, `form-row`, `form-actions`,
quantity stepper (`qty-control`), each with a `ui-*` CVA component where useful.

### Phase 4 — Commerce pieces

`price` component (฿, sale/compare-at, tabular), `pill` / chip (category & promo, toggleable),
color/material `swatch`, `product-card` (composition of card + badge + price + button),
`rating`, `stock-status` (in stock / low / sold out), `free-shipping` olive tag.

### Phase 5 — Navigation & overlays (motion tokens)

`navbar` (floating pill nav from mockups), `tabs`, `breadcrumb`, `dropdown`, `modal`, `drawer` / quick-view sheet
(`--motion-enter` / `--motion-exit`), `toast`, `tooltip`, `spinner`, `skeleton`. Focus trapping + `Esc` handling for overlays.

### Phase 6 — Docs & release

- [ ] Library README: install, fonts `<link>`, `@use` styles, theme setup + no-flash script, class reference.
- [ ] Showcase "storefront" demo page that rebuilds the editorial + mobile mockups with kit components only (proof the kit covers them).
- [ ] Version `0.1.0`, `ng build saffron-kiln-kit`, `npm pack` dry run.

---

## 6. Quality checklist (every component)

- [ ] No Tailwind; no inline `style=""` for layout/spacing; no inline `template` / `styles`
- [ ] Named classes for components; utilities only for layout between things; `_utilities.scss` last
- [ ] Sizes only `sm` / `lg` / `xl`; one cosmetic class per button
- [ ] All values from tokens; components read `--color-*` only, never `--kiln-*` or hex
- [ ] No theme selectors outside `_tokens.scss`; looks right in light, dark and OS mode
- [ ] Contrast 4.5:1 text / 3:1 UI in both themes
- [ ] Standalone, OnPush, signal inputs, `computed()` classes, `@if` / `@for`
- [ ] Native elements, real labels, `:focus-visible`, `aria-*` where needed
- [ ] Host display rule (`ui-button { display: inline-block }`) so utilities on the host work
- [ ] Unit spec + showcase page

---

## 7. Next step

Confirm or change decisions **D1–D10**, then start **Phase 0**.
