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
| `secondary` | `#456818` / `#FFFFFF`, hover `#34500F`* | `#AAD377` / `#1F3700`, hover `#C2ED8D`* | `#C2ED8D`+`#496C1C` / `#315200`+`#9CC56A` |
| `danger` | `#BA1A1A` / `#FFFFFF`, hover `#93000A` | `#FFB4AB` / `#690005`, hover `#FFDAD6` | `#FFDAD6`+`#93000A` / `#93000A`+`#FFDAD6` |
| `info` | `#00407C` / `#FFFFFF`, hover `#002F5C`* | `#A7C8FF` / `#003061`, hover `#D6E3FF`* | `#D6E3FF`*+`#00407C` / `#0457A5`+`#D6E3FF`* |
| `success` | `#1E6B3A` / `#FFFFFF`, hover `#155229`* | `#8DD7A0` / `#003919`, hover `#A9F2BB`* | `#D3F0DA`+`#0F5128` / `#10522A`+`#A9F2BB`* |
| `warning` | `#845A00` / `#FFFFFF`, hover `#654400`* | `#F5BD5C` / `#3F2A00`, hover `#FFD798`* | `#FFE2AD`+`#5C3D00` / `#5C3D00`+`#FFDDA0`* |

Primary dark hover is `#FFCBAE`*. \* = values not in the spec (kit additions). All pass `npm run check:contrast` (116 pairs, 4.5:1 text, 3:1 UI) in both themes.
Warning is a deep amber on purpose: it doubles as text color for outline/ghost buttons, which a bright yellow can't.

> Extension to the skill: the skill's single `--color-text-inverse` can't work in dark mode here
> (each dark solid needs its own dark "on" color), so `_buttons.scss` reads `--color-on-{name}`.
> `$btn-colors` still generates solid / outline / ghost from the list.

### 3.3 Theme-free tokens

| Group | Tokens |
|---|---|
| Spacing (skill scale ⊇ spec) | `--space-0 … --space-12` (4, 8, 12, 16, 20, 24, 32, 40, 48 px) |
| Layout | `--container-max: 1200px`, `--gutter` 16px / 24px (≥768px), `--section: var(--space-12)`, `--page-margin` 16px / 24px (≥768px) |
| Radius | `--radius-sm: 6px`, `--radius: 10px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-xl: 24px`, `--radius-full: 9999px` |
| Font families | `--font-display: "Crimson Pro", "Noto Serif Thai", Georgia, serif` · `--font-body: "Commissioner", "Noto Sans Thai", system-ui, sans-serif` · `--font-mono: "Source Code Pro", ui-monospace, monospace` |
| Control font sizes (skill) | `--font-xs 12px`, `--font-sm 14px`, `--font-md 16px`, `--font-lg 18px`, `--font-xl 20px` |
| Type scale (spec) | `--type-{style}-size / -line / -weight / -tracking` for display-lg, headline-lg, headline-md, title-lg, title-md, body-lg, body-md, label-lg, label-sm, mono-md (+ mobile values for display-lg, headline-lg) |
| Motion | `--motion-state: 120ms ease-out`, `--motion-enter: 260ms cubic-bezier(0.2,0,0,1)`, `--motion-exit: 160ms cubic-bezier(0.3,0,1,1)`; all 0ms under `prefers-reduced-motion` |
| Shadow / focus | `--shadow`, `--shadow-lg` (per theme), `--border-width: 1px`, `--focus-width: 2px`, `--focus-offset: 2px` |
| Control heights | `--control-sm 32px`, `--control-md 40px`, `--control-lg 48px`, `--control-xl 56px` |

Breakpoints (`$bp-md: 768px`, `$bp-lg: 1024px`) and the type scale map live in `_settings.scss` as Sass values, since CSS variables can't be used in media queries.
Mobile type sizes are applied by redefining the `--type-*` tokens below `$bp-md`, so components never need their own media queries for type.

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
          _settings.scss                Sass-only: breakpoints, type scale map (no CSS output)
          _mixins.scss                  text-style(), media-up/down(), focus-ring, tabular (no CSS output)
          _tokens.scss
          _base.scss                    reset, body, h1–h6 type scale, links, focus
          _typography.scss              display, lead, eyebrow, price, price-was, sku
          _layout.scss                  container, section, grid-12 + col-/col-md-/col-lg-
          _icons.scss
          _buttons.scss
          _badges.scss
          _cards.scss
          _forms.scss
          …one partial per component family
          _utilities.scss               ALWAYS last
          saffron-kiln.scss             entry: @use all partials in order
        lib/
          theme/theme.service.ts        (+ .spec.ts, zoneless)
          icon/icons.ts, icon.component.{ts,html}
          button/button.component.{ts,html}
          badge/badge.component.{ts,html}
          card/card.component.{ts,html}
          input/input.component.{ts,html}       (ControlValueAccessor)
          (each with a zoneless .spec.ts)
    showcase/                           (app — not published)
      src/index.html                    no-flash theme script
      src/styles.scss                   @use library styles
      src/app/pages/                    colors, typography, foundations (Phase 1); buttons, badges, cards, forms …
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

- [x] Commit the current scaffold as a baseline (`53bbe4b`). Remote `origin` added; first push failed on GitHub auth (see Section 7).
- [x] Remove the placeholder `SaffronKilnKit` component (it uses inline `template`, which breaks the rules) and empty `public-api.ts`.
- [x] Add `showcase` application (`ng g application showcase --style=scss --ssr=false --routing`). Welcome page replaced with a minimal shell; empty `app.scss` removed.
- [x] Point `tsconfig.json` path `saffron-kiln-kit` at library source for live dev; add `stylePreprocessorOptions.includePaths` so showcase can `@use` library styles.
- [x] Configure `ng-package.json` assets + library `package.json` exports for `styles/` (`saffron-kiln.scss` entry created; partials land in Phase 1).
- [x] Add `npm` scripts: `start` (showcase), `build:lib`, `watch:lib`, `build:showcase`, `test:lib`, `test:showcase`. (`check:contrast` moves to Phase 1 with the script.)
- [x] Verify Tailwind is not present anywhere. (Only optional peer entries of `@angular/build` / `ng-packagr` in the lockfile; not installed.)

**Done when:** `ng serve showcase` and `ng build saffron-kiln-kit` both run clean. ✅ Lib build ships `styles/saffron-kiln.scss` + merged `exports`; showcase builds; tests pass.

### Phase 1 — Foundations

- [x] `_tokens.scss` with both layers, light + dark mixins, theme switch block (from skill template). Layer 1 generated from Sass maps.
- [x] Propose `success` / `warning` / hover values; `scripts/check-contrast.mjs` passes for every text/background pair in both themes (116/116). `sass` added as an explicit devDependency for the script.
- [x] `_base.scss`: reset, body on tokens, h1→display-lg, h2→headline-lg, h3→headline-md, h4→title-lg, h5/h6→title-md, links, `:focus-visible` ring. Mobile sizes + reduced motion handled in tokens.
- [x] Named text classes (not utilities) in `_typography.scss`: `display`, `lead`, `eyebrow`, `price` (+ `sm`/`lg`), `price-was`, `sku`.
- [x] `_layout.scss`: `container` (1200px, page margins), `section`, `grid-12` with `col-N` / `col-md-N` / `col-lg-N`.
- [x] `_utilities.scss` from skill template, plus `sr-only`.
- [x] `ThemeService` from skill template (exported from `saffron-kiln-kit`, 5 zoneless unit tests) + no-flash script and Google Fonts link in showcase `index.html`.
- [x] Showcase shell (section nav + System/Light/Dark switch) and pages: Colors, Typography (Thai + Latin), Foundations (spacing, radius, elevation, motion, grid).

**Done when:** token page looks correct in light, dark and OS-follow modes; contrast script passes. ✅ Checked by headless-Chrome screenshots at 1280px (light, dark via OS) and 500px (mobile layout).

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

- [x] **Icon** `ui-icon` (added, needed by button-with-icon / input-field-icon): 15 line icons (search, bag, heart, user, mail, leaf, plus, minus, close, check, chevron-down/right, arrow-right, info, alert), `currentColor`, em-sized `sm`/`lg`, decorative unless `label` is set. `_icons.scss`.
- [x] **Button** `_buttons.scss` + `ui-button`: 6 colors × solid/outline/ghost + link, `sm/lg/xl` on control heights, `icon` (square icon-only), `block` (host fills flex rows too), `loading` spinner + `aria-busy`, `btn-group` + `active`. Solids use `--color-on-{name}`.
- [x] **Badge** `_badges.scss` + `ui-badge`: solid + soft tones, `sm/lg`, `count` (mono, tabular, `max` → `99+`, sr-only label), `badge-dot` (dot-only with label, or `withDot` leading), `badge-anchor` to pin on icon buttons.
- [x] **Card** `_cards.scss` + `ui-card` (host is the card): outlined / `tonal` / `elevated`, `interactive`, `sm/lg` padding; parts `card-media` (4:5, `square`, `wide`), `card-badge`, `card-media-action`, `card-header/body/footer`, `card-title/subtitle`, `card-actions`, stretched `card-link` (inner controls stay clickable via a zero-specificity rule).
- [x] **Input field** `_forms.scss` + `ui-input`: `form-group/label/control/hint/error`, `input-group` + `input-group-icon` (start or end, or a button), sizes matching buttons, `invalid`/disabled/readonly, `form-row`, `form-actions`. ControlValueAccessor via `NgControl` (no NG_VALUE_ACCESSOR) so it reads validity: invalid after touched, or when `error` / `invalid` is set; `aria-invalid` + `aria-describedby`.
- [x] Library `peerDependencies` now include `@angular/forms`.
- [x] Unit specs (zoneless): icon 3, button 5, badge 4, card 2, input 8 (reactive + ngModel) → library total 27/27.
- [x] Showcase pages: Buttons, Badges, Cards (product grid with placeholder SVG products in `public/demo/`), Input field (incl. validated checkout form). Demo frame styles moved to `showcase/src/_demo.scss`, loaded before the kit so utilities still win.

**Done when:** all four work in both themes, keyboard accessible, unit specs pass. ✅ Screenshot-checked in light and dark at 1280px.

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

## 7. Status & next step

- Phases 0–2 done. Phase 0 (`53bbe4b`) and Phase 1 (`f84ec0e`) committed; Phase 2 not committed yet.
- **GitHub push pending:** `git push -u origin main` to `https://github.com/TexGiraffez/saffron-kiln-kit.git` failed with "Invalid username or token" (a stale saved credential). Needs a fresh login on this machine.
- Next: **Phase 3**, form controls (checkbox, radio, switch, select, textarea, quantity stepper).
