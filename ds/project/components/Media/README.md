# Media


The image or video slot the block modules share: Hero, GeneralContent, TabModule, AccordionModule and CtaModule all take a `media` prop and draw it with this.

**Provide:** `src` and `alt` for an image; `video` and `poster` for a video. With neither it shows the Figma placeholder. Optionally `fit` for an image and `playVariant` for a video.

- `radius-lg` corners. Set the box's shape with `ratio` (for example `"16 / 9"`); inside a module the module sets it.
- **Video:** the poster with the play button. If `video` is a file address, pressing play swaps the poster for the player with its controls. Pass `video={true}` and handle `onPlay` to open a modal instead.
- **Placeholder:** `surface-neutral-400` with the image glyph in Rhino; a video placeholder is Asphalt.
- Write `alt` text that says what the picture shows; leave it empty for decoration.

## Cover or fit to width

An image sits in its box in one of two ways. Choose with `fit`; in a module, pass it with the picture: `media={{ src, alt, fit: "width" }}`.

| Option | Prop | What it does | Use it for |
| --- | --- | --- | --- |
| Cover | `fit="cover"` (default) | The picture fills the box and is cropped to the box's shape. The box keeps its ratio, so media line up from module to module. | Photography and video posters, where losing the edges does no harm. |
| Fit to width | `fit="width"` | The whole picture shows at the box's full width, and the box takes the picture's own height. Nothing is cropped. | Product screenshots, device mockups, diagrams, charts and anything with text or interface that must stay whole. |

- **Cover** crops from the center: keep the subject in the middle of the picture and clear of the edges. The same picture is cropped differently on mobile, where the box is closer to square.
- **Fit to width** doesn't use `ratio` or the module's ratio: a tall picture makes a tall box. Crop the file itself to the shape you want, close to 16:9 beside copy. It has no gray ground, so a picture with a transparent ground sits on the section.
- Either way a picture narrower than its box is scaled up to the box's width, so supply it large enough to stay sharp.
- A video always covers its 16:9 box; use a 16:9 poster.

## Play button

A video shows one of two play buttons. Choose with `playVariant`.

| Variant | Prop | What it shows | Use it for |
| --- | --- | --- | --- |
| Disc | `playVariant="disc"` (default) | A 64px white disc with the play triangle in Asphalt. | Most videos, and any video in a section that already has a primary button. |
| Button | `playVariant="button"` | The large primary Button with a label and the play icon at its right: the same triangle as the disc. | A video that is the main action of its section: a product tour or a demo. |

- **Label:** `playLabel` sets the words on the button; the default is "Watch Video". Use "Watch Video" for a recording and "See It in Action" for a product demo.
- Both sit in the center of the poster and play the video the same way.
- One primary button per view: when the section has its own primary button, keep the disc.
- The banner layout of GeneralContent, where the copy sits on the media, keeps the disc.
- **Accessibility:** the button's label is its name. Give the disc a name with `playLabel` when "Play video" isn't specific enough.
