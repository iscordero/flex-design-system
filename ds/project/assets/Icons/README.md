# Icons

Utility icons: line icons in the Hugeicons style (stroke rounded), so they sit with the Hugeicons library at the same weight. Each is 24 × 24, drawn on the 24px grid with 1.5px strokes, round caps and round joins, single ink in `currentColor`. In an `<img>` they render black; inline them (or use the `Icon` component) to color them with CSS: `icon-default` on light grounds, `icon-inverted` on dark, `icon-feature` or `qualys-blue` for interactive.

- **Actions and links:** `icon-download`, `icon-arrow-right`, `icon-arrow-left`, `icon-outlink`, `icon-search`, `icon-check`, `icon-plus`, `icon-cross`, `icon-more`.
- **Chevrons:** `icon-chevron-down`, `-up`, `-left` and `-right`.
- **Controls:** `icon-filter` (beside "Filter" on mobile), `icon-menu` (the mobile menu button), `icon-time` (durations and reading times on cards), and the calendar's view toggle: `icon-view-list`, `icon-view-month`, `icon-view-grid`.
- **Status:** `icon-alert-triangle`, `icon-alert-circle`, `icon-info`, `icon-check-circle`, `icon-x-circle`, plus `icon-file`, `icon-party` and `icon-cookie` for their own dialogs and bars. They carry status in dialogs, toasts and the notification bar, always in that status's color.
- **Objects:** `icon-image`, `icon-user`, `icon-mic`, `icon-browser` (a browser window) and `icon-link-square` (an arrow out of a square, for links).
- **Video:** `icon-play`, the one filled icon here. It is the triangle from the video play button, at icon size, for buttons that play a video ("Watch Video", "See It in Action").
- Redrawn in December 2026 to match Hugeicons; they replace the filled glyphs first taken from the Figma Buttons, Inputs, Cards, Filters, Navigation, Calendar and Modals sheets.
- Drawn through `Icon`, the stroke keeps the Hugeicons weight for the size: 1px at 12px, 1.25px at 16px, 1.5px at 20 and 24px, 2px at 32px. Scaling the file instead scales the stroke, so prefer the component.
- 16px in buttons, text links and fields, 4px from a button label, 8px from field text; 24px for standalone controls such as the mobile menu and close buttons.
