# TestimonialCarousel


The testimonial modules from the Figma Testimonials page: TestimonialCards in a Carousel.

**Provide:** `items` (TestimonialCard props) and `size`; optionally a `title`, a `link`, `quoteSize` and `controls`.

| Size | Figma name | Card width |
|---|---|---|
| `lg` (default) | Large Testimonial Card Carousel | 939px; add `image` to each item for the photo version |
| `sm` | Small Testimonial Card Carousel | 500px, two and a bit across |
| `video` | Video Testimonial Card Carousel | 836px, with `video` on each item |

- Section on `surface-neutral-200` with 100px above and below (the other carousels use 48px).
- Cards 24px apart, starting on the content column (up to 1440px) and running off the right edge; the next card peeks in.
- Progress bar and buttons as in Carousel, 36px under the cards: the bar centered, the buttons centered 24px beneath it (`controls="right"` puts them on one row at the right).
- **Heading:** `title` puts a heading over the cards in `h2` (SemiBold 38px, 740px wide at most), on the content column; the cards start 32px below. Leave it out when the quotes speak for themselves.
- **More success stories:** `link` (`"Read More Success Stories"` or `{ label, href }`) adds a blue TextLink with the arrow that leads to all the customer stories. It always sits top right, above the cards, like Carousel's View All link: at the right of the heading, on its last line, or on its own when there is no heading. On phones it sits at the left, under the heading if there is one. One link per module; each card keeps its own "Read the Story" link.
- **Tablet:** large and video cards become as wide as the column and the large quote drops to 24px.
- **Mobile:** 24px × 20px padding; every card is 300px wide, 16px apart; controls stack and center.

## Quote size: large or medium

Every card in the module uses one quote size, chosen against the **longest** quote, so the cards, the progress bar and the buttons fit one screen together.

| `quoteSize` | Large card | Small and video cards | Use it for |
|---|---|---|---|
| `lg` | `quote-lg` 32px | `quote-md` 24px | Short quotes: up to 200 characters (100 on a photo) |
| `md` | `quote-md` 24px | `quote-sm` 20px | Long quotes: up to about 600 characters |
| `auto` (default) | Picks for you | | Large while the longest quote is within the limit, medium once any quote is longer |

- **Why 200:** a large card is 400px tall with a quote of up to 200 characters at 32px; and the whole module (without a heading) is then 684px from top to bottom, which fits a laptop screen with the controls in view. At 300 characters the card grows to 442px, and at 600 characters to 650px, which pushes the controls off the screen. At medium the same 600 characters make a 475px card.
- **On a photo** the quote sits on a panel 62% wide, so the limit is half: 100 characters at large.
- **Cards match:** cards in a row share the tallest height, so one long quote sets the height for all. Short quotes beside a very long one leave blank room above their footers; edit the long quote down before reaching for medium.
- **Longer than 600 characters:** cut the quote, or link to the full story with "Read the Story". The module doesn't shrink the type further.
- On tablet each size drops one step (large 24px, medium 20px); on phones every quote is 16px, whatever the size.
- To set it by hand, pass `quoteSize="lg"` or `"md"`. On a single TestimonialCard, `quoteSize="md"` does the same.

## Fewer than three quotes: no carousel

With one or two items there is nothing to scroll to, so the module drops the carousel. The cards share one row and fill the content column (two at half width each, 24px apart; one at the full width), with no progress bar or buttons, and 100px above and below. A heading and its link, or the link alone, sit above the cards as in the carousel. Each card keeps its size (`lg`, `sm` or `video`) and its height matches the tallest. On phones the cards stack, 16px apart. Three or more quotes always use the carousel.

Use it once per page. A single quote can also be a TestimonialCard on its own in a section.

The logos in the preview are placeholders; use each customer's own logo file as they supply it.
