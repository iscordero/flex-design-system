# TestimonialCarousel


The testimonial modules from the Figma Testimonials page: TestimonialCards in a Carousel.

**Provide:** `items` (TestimonialCard props) and `size`; optionally a `title` and a `link`.

| Size | Figma name | Card width |
|---|---|---|
| `lg` (default) | Large Testimonial Card Carousel | 939px; add `image` to each item for the photo version |
| `sm` | Small Testimonial Card Carousel | 500px, two and a bit across |
| `video` | Video Testimonial Card Carousel | 836px, with `video` on each item |

- Section on `surface-neutral-200` with 100px above and below (the other carousels use 48px).
- Cards 24px apart, starting on the content column (up to 1440px) and running off the right edge; the next card peeks in.
- Progress bar and buttons as in Carousel, right-aligned, 36px under the cards.
- **Heading:** `title` puts a heading over the cards in `h2` (SemiBold 38px, 740px wide at most), on the content column; the cards start 32px below. Leave it out when the quotes speak for themselves.
- **More success stories:** `link` (`"Read More Success Stories"` or `{ label, href }`) adds a neutral TextLink with the arrow that leads to all the customer stories. Where it goes depends on the heading:
  - **With a heading:** at the right of the heading, on its last line, like Carousel's View All link. On phones it wraps under the heading.
  - **Without a heading:** under the cards, at the left end of the controls row, opposite the progress bar and buttons. On phones it sits centered under the buttons.
  - One link per module; each card keeps its own "Read the Story" link.
- **Tablet:** large and video cards become as wide as the column and the large quote drops to 24px.
- **Mobile:** 24px × 20px padding; every card is 300px wide, 16px apart; controls stack and center.

## Fewer than three quotes: no carousel

With one or two items there is nothing to scroll to, so the module drops the carousel. The cards share one row and fill the content column (two at half width each, 24px apart; one at the full width), with no progress bar or buttons, and 100px above and below. A heading and its link sit above the cards as in the carousel; a link without a heading sits 36px under the cards, at the left (centered on phones). Each card keeps its size (`lg`, `sm` or `video`) and its height matches the tallest. On phones the cards stack, 16px apart. Three or more quotes always use the carousel.

Use it once per page. A single quote can also be a TestimonialCard on its own in a section.

The logos in the preview are placeholders; use each customer's own logo file as they supply it.
