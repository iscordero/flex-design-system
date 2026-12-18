# Hero


The top-of-page module from the Figma Hero page (Ready for Dev): an eyebrow, a display heading, a short paragraph and up to two actions, on its own, beside media, over a photo or video, or beside a lead form.

**Provide:** `layout`, `size`, `eyebrow`, `title`, `body`, `actions`, and for the layout: `media` (split), `background` (photo, video or artwork behind the copy, or a product screenshot in the spotlight, for product and solution pages) with an optional `logo`, or `form` (a Form) with an optional `visual`.

| Figma name | Props | Use it for |
|---|---|---|
| Split Media Impact / Standard Hero | `layout="split"`, `media={{ src, alt }}` or `media={{ video, poster }}` | Product feature pages and service overviews, with a UI screenshot, lifestyle photo or demo video |
| Left-Aligned Text Impact / Standard Hero | `layout="left"` | Landing, category and index pages, where the message is text-heavy |
| Center-Aligned Impact / Standard Hero | `layout="center"` | Campaign, event and lead-generation pages, with brief, punchy copy |
| Left-Aligned Image Background Hero | `layout="left"`, `background={{ src }}` | The same, over a photo on a rounded card as wide as the content column |
| Center-Aligned Image Background Hero | `layout="center"`, `background={{ src }}` | The same, on a contained photo card |
| … Animation / Video | `background={{ video, src }}` (src is the poster) | A looping, silent background video |
| Threat Research Unit hero | `layout="left"`, `background={{ src, overlay: false, ratio, inset, position }}`, `logo` | The Qualys Threat Research Unit pages: a large TRU mark beside the copy, on the TRU artwork |
| Product and solution page spotlight | `background={{ src, spotlight: true, focus, zoom }}` | Product and solution pages: a product dashboard drawn in white lines on Qualys Blue, lit around its key number, beside left-aligned copy |
| Lead Form Hero | `layout="form"`, `form={{ … }}`, `visual` | Competitive and campaign pages that open with a sign-up |
| Hero with background visual | `layout="split"` or `"left"`, `visual` | Campaign and product launch pages that want the Lead Form hero's look without a form |

`size="lg"` is Impact (64px heading); `size="rg"` is Standard (56px).

**Layout**

- Section on `surface-neutral-200`, 48px top and bottom, content in the content column (`content-max`, up to 1440px).
- **Copy:** eyebrow in `eyebrow-xl` (22px, Title Case, `text-eyebrow` Dark Navy; white on a dark photo; 16px on mobile, still Title Case), 12px; the heading in `display-xl` (Impact) or `display-lg` (Standard), `text-primary`; 24px (Impact) or 16px (Standard); the body; 36px; the actions, 8px apart.
- **Body size:** 24px (`paragraph-lg`) in the left-aligned and centered Impact heroes; 18px beside media or a form and in the centered Standard hero; 16px in the split Standard hero.
- **Split:** copy up to 600px (at every width above mobile), 56px (`spacing-5xl`), media. Images are 14:9 (560 × 360) and videos 16:9, both `radius-lg`. Impact centers the copy on the media; Standard aligns both to the top.
- **Left and center:** the copy block is two thirds of the screen at most, never more than 960px (`copy-max`); centered heroes center everything.
- **On a photo or video:** `radius-lg`. `tone: 'dark'` (default) puts black at 50% over the picture, with white copy; `tone: 'light'` puts a white veil over it, with `text-primary` copy: 82% under centered copy; under left-aligned copy 92% fading to 30% at the far side, so the photo still shows there (a flat 86% on mobile). Every photo and video sits in a rounded card as wide as the content column (up to 1440px), with its edges lined up with the Nav and the other modules. Left-aligned copy is 56px from the top and bottom and 36px (`spacing-3xl`) from the sides inside the card; centered copy has 36px all round; 24px × 20px on phones. `background.contained: false` gives the older card instead, inset 16px (`spacing-rg`) from the window on every side (8px on phones). Actions are a primary Button and an inverted TextLink with an arrow, 16px apart.
- **Lead form:** copy on the left, the Form (`variant="gate"`) on the right on `surface-blue-100` with a deeper shadow. `visual` places a decorative graphic behind the form (see Background visual).

**Tablet (768–1023px):** split heroes stay side by side, copy 60% and media 40%, and the heading scales down. The lead form drops under the copy.

**Mobile (under 768px):** 24px × 20px padding. Media moves above the copy, 20px apart. Eyebrow 16px, heading 36px, body 18px (16px beside media or a form). Buttons stack full width, 8px apart. On a photo they keep their own width and stack 16px apart.

**Background visual**

A decorative graphic behind the hero's content: the wireframe star from the Lead Form hero (`visual-star.svg` in Images). It adds depth to a hero that has no photo, and marks campaign and launch pages.

- **Where it works:** `layout="form"` (behind the form), `layout="split"` (behind the image or video) and `layout="left"` (filling the empty right side). Pass the image's address, or an inline SVG node, as `visual`. It is ignored on centered heroes (it would sit under the copy) and on heroes with a background photo or video (it would fight the picture).
- **The image:** use the supplied star. Any replacement must be a vector (SVG) or a transparent PNG at least 1840px wide, roughly square, light and airy (pale blues, thin lines, lots of empty space), with no text, logos or faces in it. Never recolor, rotate or crop the supplied file.
- **Layering:** the graphic always sits behind: under the form, under the media, and never under the copy. The form or media keeps its own background and shadow on top of it.
- **Size and position:**
  - Lead form: 165% of the form's width, starting 7.5% left of the form and 15% above it.
  - Split media: the same, measured from the image or video.
  - Left-aligned text: the copy keeps a 600px column; the graphic fills the right side at 110% of its width, centered top to bottom, starting 4% in from the side's left edge. That side is at least 360px tall.
- **Overflow:** the graphic is larger than its box on purpose. The hero section clips it at its own edges (`overflow: hidden`), so it can bleed off the top, bottom and right of the section but never into the next section or across the page.
- **Display:** shown in full color at full opacity, no blend mode, no shadow. It doesn't move: no parallax, animation or hover effect, so there is nothing to switch off for reduced motion.
- **Tablet (768–1023px):** split and left-aligned heroes keep their row, so the graphic keeps its place and scales with the narrower side. The lead form drops under the copy, and the graphic follows the form.
- **Mobile (under 768px):**
  - Split media: the image moves above the copy, and the graphic rises from behind the image's foot into the space above it (124% of the image's width, its bottom edge 4% below the image), so it never reaches the copy.
  - Lead form: the graphic sits behind the form at 184% of its width, starting 12% down and 27.5% to the left.
  - Left-aligned text: hidden, because there is no empty side to fill.
- **Accessibility:** decoration only. It is `aria-hidden`, its image has empty `alt`, and it takes no pointer events, so it can't be clicked or focused.
- **Use it once per page,** in the hero. Don't add it to other sections, and don't place text, buttons or badges over it.

**Threat Research Unit (logo and artwork)**

The hero for the Qualys Threat Research Unit (TRU) pages: white copy on the TRU artwork (`hero-bg-tru.webp` in Images, a blue sphere with a network of nodes on the right), with a large TRU mark (`qualys-tru-mark.png` in Logos) beside the copy. It is the left-aligned hero on a background, with these options:

```js
h(Hero, { size: 'rg', logo: TRU_MARK, title: 'Qualys Threat Research Unit', body: …,
  background: { src: TRU_ART, overlay: false, ratio: 2000 / 736, inset: '12%', position: '80% 50%' } })
```

- **`background.overlay: false`:** no dark overlay; the artwork is already made for white copy. On phones a soft fade of Blue Gradient end (`blue-gradient-end` at 60%) still sits behind the copy, gone by 58% of the card's height, because the phone crop puts the artwork's lighter part there.
- **`background.ratio`:** the artwork's width ÷ height (2000 / 736). Above mobile the card is at least that shape, so the artwork shows whole, and the copy sits a little above the middle (56px above, 100px below). If the copy needs more room the card grows, and the artwork's left side stays in view.
- **`background.inset`:** the copy starts this far in from the card's left edge above mobile (12% for the TRU artwork, inside the sphere; never less than 36px).
- **`background.position`:** the part of the artwork kept in view on phones (80% 50% for TRU, so the network shows under the copy).
- **`logo`:** an image address, `{ src, alt }`, or your own node. Its `alt` is empty by default: the heading already names the unit. It works on left-aligned heroes on a background and is ignored elsewhere.
- **The mark beside the copy:** the mark is 200px wide, 56px (`spacing-5xl`) from a copy column of up to 440px that is centered on it; the body is paragraph-md (18px). On smaller desktops the mark (down to 144px), the column (30% of the screen) and the heading (down to 36px) scale with the screen.
- **Tablet (768–1023px):** the mark is 144px, 36px from a 320px column. The artwork's left side stays in view, so the network sits at the right edge, clear of the copy.
- **Mobile (under 768px):** the card is 3:4 (taller if the copy needs it), with the copy at the top and the artwork below it. A 72px mark sits beside the heading (24px, two lines), 16px apart; the body (18px) and actions run the full width under them.
- **Contrast:** checked against the artwork at 375, 834, 1024, 1280 and 1440px: the body is at least 4.7:1, and the heading (large text) at least 5.1:1.

**Product and solution page spotlight**

The hero for product and solution pages, picked from the product page hero explorations (version 32): white copy on Qualys Blue, with a product dashboard beside it, turned into white lines and lit around its key number, under a thin arc with a small dot. The picture shows the product without boxing in the copy.

```js
h(Hero, { size: 'rg', eyebrow: 'Enterprise TruRisk Platform', title: 'Measure, Communicate and Eliminate Cyber Risk', body: …,
  background: { src: TRURISK_DASHBOARD, spotlight: true, focus: '10.75% 25.9%', zoom: 1.115 },
  actions: [h(Button, null, 'Get Started'), h(TextLink, { tone: 'inverted', arrow: true, href: … }, 'Watch the Demo')] })
```

- **`background.spotlight: true`:** turns the look on. The hero is always left-aligned (`layout="center"` is ignored), always dark with white copy (`tone` is ignored), and `ratio`, `inset` and `overlay` don't apply.
- **`background.src`:** a light product screenshot: dark lines and text on white, wide (2000px), with no photos, logos or faces. It is shown inverted, so the white ground disappears into the blue and the lines turn white. Use `product-trurisk-dashboard.webp` in Images for TruRisk; for another product or a solution, a screenshot of the dashboard that fits the page, made the same way.
- **`background.focus`:** the point of the picture to light, as `'x% y%'` of the picture (default the middle). For the TruRisk dashboard it is the TruRisk score dial, `'10.75% 25.9%'`. That point sits under the glow and the arc; the picture around it fades out softly.
- **`background.zoom`:** the picture's width as a multiple of the card's width (default 1.1; 1.115 for the TruRisk dashboard, so the score card and its numbers show and the second column runs off the edge).
- **Card:** the blue runs from Blue Gradient end (`blue-gradient-end`) behind the copy to Qualys Blue (`qualys-blue`) on the right, at 100°; the card is at least 560px tall and the copy is centered top to bottom. Under 1280px the darker blue reaches further, behind the longer lines.
- **Copy:** up to 680px wide (48% of the screen on smaller desktops), so it ends before the picture starts. Actions: the primary Button (red, an agreed exception to Button's inverted-only rule on blue) and an inverted TextLink with an arrow.
- **Light:** a glow of `blue-gradient-start` mixed 55% with white, at 60%, behind the focus point.
- **Picture:** turned into white lines (inverted, then blended onto the blue), at 92%, inside a soft oval window on the right of the card, with its top edge faded.
- **Arc:** a 1.5px white line with a soft glow, 205px from the focus point at 1440px, curving over it and fading out at both ends, with a small white dot on it. It follows the dial instead of framing the content.
- **Scaling:** the picture, light and arc are laid out on a stage 1328 × 560 in shape (the card at 1440px), centered top to bottom. It scales with the screen and stops growing at the widest card (1440px), so they keep their places on every desktop.
- **Tablet (768–1023px):** the same, smaller; the copy wraps to more lines and the card grows to fit it.
- **Mobile (under 768px):** the copy at the top, full width; the picture along the card's foot, its focus point 115px in and 135px up, with a smaller arc (118px) over it. The card is at least 700px tall, and the copy always keeps 276px clear above the foot, so a longer copy makes the card taller instead of running into the picture. The blue runs at 170°, dark at the top.
- **Accessibility:** the picture, light and arc are decoration: hidden from screen readers, the picture with empty `alt`. Nothing moves.
- **Contrast:** checked against the TruRisk dashboard at 375, 834, 1024, 1280, 1440, 1680 and 1920px: every line of copy passes (the eyebrow and body at least 4.5:1, the heading at least 3:1 as large text), with the lowest margin about 4% above the minimum, on the eyebrow at 1440px. Check again with another screenshot or focus point.

**Character counts (from Figma)**

| Layout | Headline | Body |
|---|---|---|
| Split | 40–60, under two lines on desktop | 120–160 |
| Left-aligned | 50–75 | 150–200 |
| Centered | 30–50 | 100–140 |

Eyebrow: about 20 characters.

**Do / Don't**

- Do keep one primary action; add a secondary Button or a TextLink only when there is a second step.
- Do give every photo and poster `alt` text, or leave it empty when it is decoration.
- Don't center long headlines; use the left-aligned hero.
- Prefer a pale, quiet picture for the light tone. The veil keeps dark copy readable on a busier photo, but it also washes the photo out. Figma draws white at 25%, which left the copy hard to read; raised in review.
- Background video plays silent and looped, and stays on its poster when the reader asks for reduced motion.

Where the Figma frames disagree, one value is used:

- The Layout Implementation frames draw the left-aligned photo hero as a card inset 16px from the window, with its copy on the content column. From review, the card is the content column instead (up to 1440px), lined up with the Nav, with the copy 36px (`spacing-3xl`) inside it. The inset card is still available with `background.contained: false`.
- In the Lead Form hero the star visual is drawn on top of the form; here it sits behind, so the form stays usable.
- The mobile Standard split hero is drawn with a 32px heading; every mobile hero uses 36px.
- The tablet frames squeeze the media to a sliver; here copy and media share the row 60/40.
- The Threat Research Unit frames are drawn edge to edge; here they sit in the same rounded card as the other photo heroes, as wide as the content column.
- The TRU mobile frames show the body both indented under the heading and full width; here it runs full width, for longer lines and so it stays clear of the network.
- The TRU frame (Desktop-2) is drawn on a version of the artwork with vertical lines; that file wasn't supplied, so the hero uses the horizontal-line artwork.
- The product and solution page spotlight has no Figma frame: it comes from the product page hero explorations (version 32, after review: between the full dashboard with a large lens and a close-up on the score). The light and arc are drawn in code, not supplied as artwork.

- **Banner:** the form can open with a banner (`form.banner`): a photo, a headline on a color, a headline with an image, or a headline over a photo. See Form for the variants.
