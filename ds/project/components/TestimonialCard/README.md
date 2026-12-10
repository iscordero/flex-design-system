# TestimonialCard


A customer quote from the Figma Testimonials page: the customer's logo, the quote, who said it and a link to the story.

**Provide:** `quote`, `name`, `company`, `logo` and `logoAlt`; optionally `avatar`, `link`, `size`, `quoteSize`, `image` or `video`.

| Figma name | Props | What it shows |
|---|---|---|
| Large Testimonial Card | default | 939px wide in a carousel; the full width of the content column when it is the only card. 400px tall at least (taller for a long quote; cards in a row match the tallest), the quote in `quote-lg` (32px) |
| Full Image Background Large Testimonial Card | `image` | The same over a photo, with the quote on a white panel |
| Small Testimonial Card | `size="sm"` | 500px wide, the quote in `quote-md` (24px) |
| Video Testimonial Card | `video` | The small card with a portrait clip on the right |

- White, `radius-lg`, `shadow-drawer`. Padding is 36px (large) or 24px (small).
- **Hanging punctuation:** the opening quotation mark sits in the margin, just left of the text, so the quote's first letter lines up with the logo above, the lines below and the avatar. The card does this itself when the quote starts with a quotation mark (“, ‘, „, « or "). A quote passed as elements instead of text can wrap its opening mark in `<span className="q-hang">“</span>`.
- **Logo:** up to 60px tall, at the top left; 24px below it, the quote.
- **Quote size:** `quoteSize="md"` sets the quote one step smaller for long quotes: `quote-md` (24px) on the large card, `quote-sm` (20px) on small and video cards. Large suits quotes of up to 200 characters (100 on a photo), medium up to about 600. In a TestimonialCarousel the module picks one size for all its cards (see its Quote size section).
- **Foot,** pinned to the bottom: a 40px Avatar with the name (Wix Madefor Text SemiBold 16px) over the company (`text-secondary`), and on the right a blue TextLink with the arrow, "Read the Story".
- **On a photo:** the picture fills the card with a hairline edge; the content sits on a panel 62% wide, white at 90%, `radius-md`, 24px padding.
- **With a video:** the clip is 312px wide with `radius-rg`, 24px from the copy, with the play button. The person shows without an avatar. With no video, leave `video` out and the quote takes the full width.
- **A single card:** when the Large card is the only quote in its section, it takes the full width of the content column, and its quote stops at two thirds of the screen (`copy-max`) so it never runs the full width. In a carousel or a row of two, the quote uses the card's width. Don't hold it at 939px or center it: 939px is its width in a carousel, where the next card peeks in. Use TestimonialCarousel with one item, or place the card in a section (`.q-section` › `.q-section__inner`); either way it fills the column. The photo version does the same, with its panel still 62% wide.
- **More success stories:** the link to all customer stories belongs to the module, not the card: TestimonialCarousel's `link` puts it top right, above the cards, with or without a heading. The card's own link stays "Read the Story".
- **Mobile (in TestimonialCarousel or on its own in a section):** the same card as on desktop (white, `radius-lg`, `shadow-drawer`, no outline, the small card's 24px padding), 300px wide in the carousel; the quote drops to 16px; the link moves under the person. A video moves to the top at 16:9.

Video behavior, from the Figma usage notes:

- Use one aspect ratio for every clip, preferably 9:16, with a clear, uncluttered thumbnail.
- On hover the thumbnail may play silently; pressing play opens the video in a modal that dims the page, with the usual controls and a close button. Handle that with `video={{ video: true, poster, onPlay }}`.
- Video cards and small cards can share one carousel.

Do / Don't:

- Do keep quotes under about 200 characters, in the customer's words, inside curly quotation marks (“ ”). Up to about 600 characters works at the medium quote size; beyond that, cut the quote.
- Do give the logo `logoAlt` text (the company name).
- Don't use a busy photo behind the panel.

Notes:

- The large card is drawn with a different shadow (0 4px 24px at 10%) from the others; all use `shadow-drawer`.
- The Figma usage notes for the non-video cards are still placeholders.
