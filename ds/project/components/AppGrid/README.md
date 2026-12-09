# AppGrid


The app suite: one card per product family, each with its icon, name and an optional subtext over a blue rule, and its apps listed as links. An optional copy block (title, paragraph, text link) sits above the cards. The copy is centered (left-aligned on phones); the cards are centered or left-aligned.

**Provide:** `groups` (`{ title, description, icon, links }`, where `description` is the card's subtext and each link is text or `{ label, href }`), and optionally `title`, `body`, `link`, `align`, `eyebrow` and `label`.

**Sizes**

- **Copy:** 800px wide at most (and never more than two thirds of the screen, `copy-max`): the heading in `h2`, 16px, the body in `paragraph-rg`, then a blue TextLink with an arrow. 48px below it, the cards.
- **Alignment:** `align="center"` (default) centers each card's icon, name and subtext. `align="left"` sets them on the left, the icon over the name and subtext at the card's left padding. The copy above stays centered either way, so the heading sits in the same place whichever the cards use. The apps and the rule are the same either way.
- **Cards:** as many 220px columns as fit, 24px (`gutter`) apart: five families fill a desktop row. Each card is `surface-neutral-100`, `radius-lg`, `shadow-card`, 24px padding, and cards in a row share the tallest height.
- **Card head:** an 80px Feature Icon over the family name in `h3` (SemiBold 24px), 16px apart.
- **Subtext** (optional, `description` on a group): a short line under the family name, 8px below it, in IBM Plex Sans 16px, `text-secondary`, above the rule. Give every card in the module a subtext, or none.
- **Rules line up:** the cards in a row share their head height, set by the tallest name and subtext, so the blue rules sit at one height across the row (in browsers without CSS subgrid, names get three lines' room instead).
- **Rule:** 4px of `qualys-blue` across the card's full width, 24px above and below.
- **Apps:** IBM Plex Sans 16px, `text-primary`, 16px apart.

**States**

- **Hover and focus:** an app turns `hyperlink-default` with a 1px underline, like a Hyperlink.

**Mobile:** one card per row. The icon (48px) sits left of the family name and subtext, which are left-aligned; the icon is centered on the name, or lines up with its top when there is a subtext. The copy above the cards is left-aligned on phones, link included, whatever `align` says.

**Accessibility**

- The cards are a list named by `label` ("Apps" by default); each family name is a heading one level below the section title; each app is a link.
- The icons are decoration.

Do / Don't:

- Do keep family names short (two lines at most) and list each app once.
- Do keep a card's subtext to one short line (about 60 characters, two lines at most) that says what the family does; leave it out of every card when the names say enough.
- Do pick the cards' alignment for the content: centered for short names and subtexts, left-aligned when they run to several lines.
- Don't add more than the subtext inside the cards; link to the app's page instead.

Notes:

- First built for the homepage redesign ("A Powerful Suite of Apps on a Single, Unified Platform").
