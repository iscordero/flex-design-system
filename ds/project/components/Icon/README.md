# Icon


Inline SVG icons in five preset sizes and three approved colors. Two sources: **Hugeicons** (free, stroke rounded, MIT), the general stroke icon library, and the **Qualys utility icons** the components are built with: line icons in the same Hugeicons style, plus the filled event, promo and social glyphs.

**Provide:** `name` or `icon`, a `size` and, when the icon is not simply the color of the text beside it, a `tone`. Add `title` when the icon carries meaning on its own; otherwise it is hidden from assistive tech.

- `name="hi:<name>"` draws a bundled Hugeicon: the **Arrows**, **Alert**, **AI**, **Bookmarks** and **Add and remove** sets (336 icons). Names are the Hugeicons names in kebab case: `Alert01Icon` is `hi:alert-01`, `ArrowRight02Icon` is `hi:arrow-right-02`.
- `icon={Alert01Icon}` draws any other free Hugeicon, imported from `@hugeicons/core-free-icons`. Designers pick from the same library in the Hugeicons Figma plugin (Free, Stroke rounded).
- `name="download"` (no prefix) draws a Qualys utility icon (listed below). The line ones draw exactly like a Hugeicon, at the same stroke weights.

## Sizes

Each size sets the box and the stroke weight together. The stroke is drawn at that weight whatever the scale, so lines stay even across a page.

| Size | Box | Stroke | Use it for | Used in the system today |
| --- | --- | --- | --- | --- |
| `xs` | 12px | 1px | Next to 12px text and in tight spots | Breadcrumb separators, the small Checkbox tick, the close cross on small chips |
| `sm` | 16px | 1.25px | The default, next to 14–16px text | Button and link arrows, inputs, dropdown chevrons, search, filter, menu, the nav menu arrows, card times, comparison ticks, toast and notification icons, the small social glyphs |
| `md` | 20px | 1.5px | Controls that stand alone, next to 18–20px text | Card download and outlink icons, calendar view switches, SocialButton small |
| `lg` | 24px | 1.5px | Standalone UI icons. The size Hugeicons are drawn at | Close buttons on dialogs and drawers, status icons in dialogs, event-type icons, the cookie icon, SocialButton |
| `xl` | 32px | 2px | Feature lists, empty states, section markers | The tick in SuccessConfirmation |

- Match the icon to the text beside it: `xs` for 12px text, `sm` for 14–16px, `md` for 18–20px.
- Keep one size per row or list. Don't mix weights in one group.
- Above 32px, use a Feature Icon (the illustrated, two-tone set), not a scaled-up stroke icon.
- **Outside this scale, on purpose:** Feature Icons (30–56px in drawers, accordion modules and solution cards, 87.5px in Stats) and the 56 × 43 `general-*` promo icons are illustrations, not UI icons. Everything else in the system uses the five sizes.
- A number still works as `size` (px). Line icons (utility and Hugeicons) then take the stroke of the nearest preset: under 14px 1px, under 18px 1.25px, under 28px 1.5px, larger 2px. So every line icon on a page has one of the five weights; prefer the presets anyway.
- Touch targets: an icon that is a control sits in at least a 44px target on touch screens, whatever its size.

## Colors

| Tone | Token | Use it for |
| --- | --- | --- |
| `black` | `icon-default` (Charcoal) | The default on light grounds |
| `blue` | `icon-feature` (Qualys Blue) | To draw the eye: features, links, active states. Not for small icons in running text |
| `white` | `icon-inverted` | On Charcoal, the blue gradients and photos |

- Without `tone` the icon takes the color of the text around it (`currentColor`), which is right inside buttons and links.
- One color per icon. No two-tone stroke icons, gradients or opacity changes.
- Status icons (alerts, toasts, the notification bar) take their status color instead, as Toast and AlertDialog set it: `qualys-red` for errors and destructive actions, `utility-warning-default`, `utility-success-default`, and `qualys-blue` for information.
- Contrast: black and white pass on their grounds; blue on white is 3.78:1, enough for icons (3:1) but keep it off icons that carry meaning without a label.

## Qualys utility icons

**Line icons, in the Hugeicons style** (24px grid, round caps and joins, the Hugeicons stroke weight at each size): `download`, `arrow-right`, `arrow-left`, `outlink`, `search`, `check`, `plus`, `cross`, `more`, `chevron-right|left|up|down`, `filter`, `menu`, `time`, `view-list|month|grid`, the status icons `alert-triangle`, `alert-circle`, `info`, `check-circle`, `x-circle`, `file`, `party` and `cookie`, the objects `image`, `user`, `mic` and `browser`, `link-square` (a link out of a square), and `social-url`.

**Filled glyphs, kept as drawn:** the five `event-*` icons, the three `general-*` promo icons, the network marks `social-linkedin|x|facebook|instagram|vimeo|youtube`, and `play`: the triangle from the video play button, at icon size.

- Components that name these (Button, TextLink, cards, events, SocialButton) keep using them. For anything new, use Hugeicons.
- `general-events`, `general-webinar` and `general-resource` are 56 × 43 line icons for hub promo cards: `size` sets their height (43 there).
- `social-*` are the 24px social glyphs; use them through SocialButton.
- Where the newer line icons are used: `info` marks information messages (Toast, AlertDialog, NotificationBar); `more` is the button behind collapsed breadcrumbs; `mic` marks Speaking Engagement events. `image`, `user`, `browser` and `link-square` are ready for new components.
- Placeholder images (the empty avatar and the empty media) keep their filled glyphs: line icons are for UI elements, at the five sizes, not for placeholders.
- `outlink` marks links that leave qualys.com; `arrow-right` marks links that stay.
- `play` marks a button that plays a video ("Watch Video", "See It in Action"), before its label. It is filled, not a line icon, so it matches the play button on the video itself.

## Accessibility

- Decorative icons are hidden from screen readers. An icon alone in a button needs the button's `aria-label`; an icon that carries meaning on its own takes `title`.
- Never rely on an icon alone for a status: pair it with text.
