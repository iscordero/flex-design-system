# TabModule


The tab module from the Figma Tab Modules page: a white card with Tabs across the top, and under them a heading, copy, actions and media that change with the tab.

**Provide:** `items` — one per tab, each with `label`, `title`, `body`, `actions` and `media` — and optionally `align="left"`, `label` (what the tabs are, for screen readers), `height="fit"` and `contentWidth="full"` (see Fit height and full width).

- Section on `surface-neutral-200`, 48px top and bottom. The card is the content column (up to 1440px): `surface-neutral-100`, `radius-lg`, `shadow-card`, 36px padding.
- **Tabs:** the Tabs component, centered at the top of the card; `align="left"` puts them at the top left. Use up to eight short labels; longer sets scroll sideways.
- **Content,** 48px under the tabs: copy and media in two equal columns, 48px apart, lined up at the top (see Alignment and copy length).
- **Copy:** the heading in `h2` (SemiBold 38px), 24px, the body in `paragraph-rg`, 24px, the actions, 8px apart. The Figma sets: a primary Button; primary and secondary; primary and a TextLink (`tone="blue"`, with the arrow).
- **Media:** 16:9, `radius-lg`; an image, or a video with the play button.
- **Tablet (under 1024px):** one column, as in GeneralContent and AccordionModule: the copy, 32px, then the media at 16:9.
- **Mobile:** 24px card padding, 24px between the parts. The copy comes first and the media follows at 287:250. Buttons keep their own width and stack.
- Switching tabs slides the blue bar and swaps the content. Arrow keys move between tabs.

## Alignment and copy length

The rule for developers, tested with one-line to three-line headings and bodies from one sentence to three paragraphs (about 1,250 characters), at 1440, 1024, 768 and 390px:

- **Top-aligned, always.** The copy and the media start on the same line: the first line of the copy (the eyebrow if there is one, otherwise the heading) is level with the top edge of the media on every tab. Nothing is centered top to bottom, so a longer or shorter heading never moves where the copy starts.
- **Copy grows downward.** The spacing is fixed (heading, 24px, body, 24px, actions) and is never stretched to fill the column. When the copy is taller than the media, it runs on below the media's bottom edge; the media stays at the top and keeps its 16:9 shape.
- **The card doesn't jump.** From 1024px up the card is as tall as its tallest tab (unless `height="fit"`), so neither the card nor the page under it moves when the tab changes. Shorter tabs leave the spare room at the bottom of the card. Hidden tabs keep their place in the layout but are invisible, out of the tab order and hidden from screen readers.
- **Under 1024px** the columns stack and each tab takes its own height, so the media follows its copy with no gap. With `autoplay` the card keeps the height of its tallest tab at every width, so the page doesn't move by itself.
- **What fits beside the media.** At 1440px the media is 340px tall: a two-line heading (up to about 60 characters), a body of up to about 450 characters and one row of actions fit beside it. At 1024px the columns are 396px wide and the media 223px tall, so most copy runs a little past it; that is expected.
- **Keep tabs alike.** Because the card takes the height of the tallest tab, one very long tab leaves blank room under every other tab. Keep the tabs of one module within about one heading line and 150 body characters of each other, and follow the Content guide (heading 50 to 60 characters, body up to 175). When the content can't be alike, such as a directory where one tab lists three items and another eight, use `height="fit"`.
- **Eyebrows on every tab or on none,** so the heading sits on the same line on every tab.

## Fit height and full width

Two options for tabs that hold lists or directories rather than copy beside media, such as offices by region.

| Option | Prop | What it does | Use it for |
| --- | --- | --- | --- |
| Tallest (default) | `height="tallest"` | From 1024px up the card is as tall as its tallest tab, so the page never moves when the tab changes. | Tabs of copy and media, kept close in length. |
| Fit | `height="fit"` | The card takes the open tab's height at every width, so a short tab leaves no blank room. The page under the card moves up or down when the tab changes. | Tabs whose content can't be alike in length, such as three offices in one region and eight in another. |
| Copy width (default) | `contentWidth="copy"` | A tab without media keeps its copy to `copy-max` (two thirds of the screen, 960px at most), so lines stay readable. | Paragraphs. |
| Full width | `contentWidth="full"` | A tab without media uses the card's whole width. Tabs with media are unchanged. | Grids and lists of short items (a FeatureList, office addresses), not running text. |

- `height="fit"` is ignored with `autoplay`: an autoplaying card keeps its tallest tab's height so the page never moves by itself.
- With `height="fit"` hidden tabs take no room at all, so content inside them (an open Accordion row, for example) can't show through.
- Keep a heading, or the same structure, on every tab so the top of the content stays put when the height changes.

Do / Don't:

- Do keep every tab to the same structure and close in length, so the card has no blank room.
- **Autoplay:** `autoplay` passes straight to Tabs: the tabs advance every six seconds (or the time given), wait on hover and focus and stop when the reader picks a tab. There is no pause button.
- Don't put more than one primary Button in a tab.

The Figma usage notes are still placeholders ("Used for…").
