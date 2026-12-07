/**
 * Saffron Kiln icon set: 24×24 line icons drawn with `currentColor`
 * (stroke 1.75, round caps), so they follow the text color in both themes.
 * Each icon is one SVG path; separate strokes are sub-paths (`M …`).
 */
export const ICONS = {
  'search': 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z M20 20l-4-4',
  'bag': 'M5 8h14l-1 12H6L5 8Z M9 8V7a3 3 0 0 1 6 0v1',
  'heart': 'M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z',
  'user': 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M5 20a7 7 0 0 1 14 0',
  'mail': 'M4 6h16v12H4Z M4 7l8 6 8-6',
  'leaf': 'M5 19C5 11 10 5 19 5c0 9-6 14-14 14Z M5 19l8-8',
  'plus': 'M12 5v14 M5 12h14',
  'minus': 'M5 12h14',
  'close': 'M6 6l12 12 M18 6 6 18',
  'check': 'M5 12.5l4.5 4.5L19 7.5',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 6l6 6-6 6',
  'arrow-right': 'M5 12h14 M13 6l6 6-6 6',
  'info': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 11v5 M12 8h.01',
  'alert': 'M12 4l9 16H3L12 4Z M12 10v4 M12 17h.01',
} as const;

export type IconName = keyof typeof ICONS;

export const ICON_NAMES = Object.keys(ICONS) as IconName[];
