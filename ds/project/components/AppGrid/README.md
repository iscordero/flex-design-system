# AppGrid


The app suite: one card per product family, each with its icon and name over a blue rule and its apps listed as links. An optional copy block (heading, subtext, text link) sits above the cards, centered or left-aligned.

**Provide:** `groups` (`{ title, icon, links }`, where each link is text or `{ label, href }`), and optionally `title`, `body` (the subtext), `link`, `align`, `eyebrow` and `label`.

**Sizes**

- **Copy:** 800px wide at most: the heading in `h2`; 16px below it, the subtext (`body`) in `paragraph-rg`; 32px below that, a neutral TextLink with an arrow. 48px below the copy, the cards. The subtext is optional: without it, the link sits 32px under the heading.
- **Alignment:** `align="center"` (default) centers the heading, subtext and link over the cards. `align="left"` lines them up with the left edge of the first card, for pages where the sections around it are left-aligned. The cards look the same either way.
- **Cards:** as many 220px columns as fit, 24px (`gutter`) apart: five families fill a desktop row. Each card is `surface-neutral-100`, `radius-lg`, `shadow-card`, 24px padding, and cards in a row share the tallest height.
- **Card head:** an 80px Feature Icon centered over the family name in `h3` (SemiBold 24px), 16px apart. Names get three lines' room, so the rules line up across the row.
- **Rule:** 4px of `qualys-blue` across the card's full width, 24px above and below.
- **Apps:** IBM Plex Sans 16px, `text-primary`, 16px apart.

**States**

- **Hover and focus:** an app turns `hyperlink-default` with a 1px underline, like a Hyperlink.

**Mobile:** one card per row. The icon (48px) sits left of the family name, which is left-aligned. The copy keeps its alignment: centered copy stays centered, left-aligned copy stays left, link included.

**Accessibility**

- The cards are a list named by `label` ("Apps" by default); each family name is a heading one level below the section title; each app is a link.
- The icons are decoration.

Do / Don't:

- Do keep family names short (two lines at most) and list each app once.
- Do keep the subtext to one or two sentences; leave it out when the heading says enough.
- Do match the alignment of the sections around it: centered under a centered hero, left-aligned among left-aligned modules.
- Don't add body copy inside the cards; link to the app's page instead.

Notes:

- First built for the homepage redesign ("A Powerful Suite of Apps on a Single, Unified Platform").
