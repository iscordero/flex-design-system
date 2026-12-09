# Media


The image or video slot the block modules share: Hero, GeneralContent, TabModule, AccordionModule and CtaModule all take a `media` prop and draw it with this.

**Provide:** `src` and `alt` for an image; `video` and `poster` for a video. With neither it shows the Figma placeholder. Optionally `fit` for an image, and `padding` with an inset image.

- `radius-lg` corners. Set the box's shape with `ratio` (for example `"16 / 9"`); inside a module the module sets it.
- **Video:** the poster with a 64px white play button, its triangle in Asphalt. If `video` is a file address, pressing play swaps the poster for the player with its controls. Pass `video={true}` and handle `onPlay` to open a modal instead.
- **Placeholder:** `surface-neutral-400` with the image glyph in Rhino; a video placeholder is Asphalt.
- Give the play button a name with `playLabel` when "Play video" isn't specific enough.
- Write `alt` text that says what the picture shows; leave it empty for decoration.

## Cover, fit to width or inset

An image sits in its box in one of three ways. Choose with `fit`; in a module, pass it with the picture: `media={{ src, alt, fit: "width" }}`.

| Option | Prop | What it does | Use it for |
| --- | --- | --- | --- |
| Cover | `fit="cover"` (default) | The picture fills the box and is cropped to the box's shape. The box keeps its ratio, so media line up from module to module. | Photography and video posters, where losing the edges does no harm. |
| Fit to width | `fit="width"` | The whole picture shows at the box's full width, and the box takes the picture's own height. Nothing is cropped. | Product screenshots, device mockups, diagrams, charts and anything with text or interface that must stay whole. |
| Inset | `fit="inset"` | The whole picture sits inside a Misty Blue box (`surface-blue-200`) with the same padding on all four sides: 32px (`spacing-2xl`), or 24px (`spacing-xl`) with `padding="sm"`. Both are 16px on mobile. The picture has `radius-media` corners and a soft shadow (`shadow-dropdown`). Nothing is cropped. | A product screenshot or device mockup that should read as a framed piece on its own ground, not as part of the page. |

- **Cover** crops from the center: keep the subject in the middle of the picture and clear of the edges. The same picture is cropped differently on mobile, where the box is closer to square.
- **Fit to width** and **Inset** don't use `ratio` or the module's ratio: the box takes its height from the picture, so a tall picture makes a tall box. Crop the file itself to the shape you want, close to 16:9 beside copy.
- **Fit to width** has no gray ground, so a picture with a transparent ground sits on the section.
- **Inset** keeps its padding even because the box follows the picture: the box is the picture's height plus the padding, top and bottom. Its ground is always Misty Blue, so don't use it on a Misty Blue ground, where the box would disappear. The shadow follows the picture's shape, so a device mockup with a transparent ground gets the device's shadow, not a rectangle's; it sets a light screenshot's edges apart from the Misty Blue.
- **Inset padding:** 32px is the default. Choose 24px with `padding="sm"` (in a module, `media={{ src, alt, fit: "inset", padding: "sm" }}`) when the picture should be larger in its box, for example in a narrow column. On mobile both are 16px.
- In each case a picture narrower than its box is scaled up to fill the width, so supply it large enough to stay sharp.
- A video always covers its 16:9 box; use a 16:9 poster.
