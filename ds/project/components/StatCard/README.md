# StatCard


One figure from the Figma Stats page: a feature icon, a large number with its unit, a short label and one line of description.

**Provide:** `value` and usually a `label`; optionally `suffix` ("%", "x") or `prefix` ("#"), `icon` (a Feature Icon), `description`, `labelPosition`, `tone` and `size`.

- **Tone:** `solid` (default) is `qualys-blue` with white figures and a `misty-blue` description; `outline` is a 1px `qualys-blue` outline with blue figures and a `text-secondary` description; `plain` has no card at all: the figure and its label in `qualys-blue`, the description in `text-primary`, 12px below.
- **Plain:** for figures that sit in a copy block or beside a picture rather than in a row of cards, such as two figures under a paragraph. No padding, so it lines up with the text around it. Two side by side, 24px apart; they stack on phones. Stats takes `tone="plain"` with `layout="cards"`.
- **Large (`lg`, three in a row):** 36px padding. The number is `stat-lg` (Bold 86px) with its unit at 48px on the same baseline; the label is Wix Madefor Text Medium 38px; the description is `paragraph-rg`, 16px below.
- **Medium (`md`, four in a row):** 16px top and 24px side and bottom padding. Number `stat-md` (64px) with a 38px unit; label Medium 24px.
- **Icon:** a Feature Icon in a 56px box, 8px above the number.
- **Label above:** `labelPosition="above"` puts the label over the number, 4px apart (`spacing-5xs`), for action words that lead into the figure: "Up to", then 70%, then "less time spent on manual patching". Same sizes and colors as below the number, which is the default (`below`).
- **No label:** a figure can be just the number and its description. The description then steps up so the figure doesn't look unfinished: `paragraph-lg` (24px) in large cards, `paragraph-md` (18px) in medium cards. Same color and line height.
- `radius-lg`. Cards in a row share the tallest height.
- **Count up:** the number runs from 0 to its value once, when the card first scrolls into view: 1.2 seconds, easing out. The unit and label don't move. People who prefer reduced motion see the final number straight away, and so does a value that isn't one plain number ("24/7"). Screen readers get the final value only. `countUp={false}` turns it off.
- **Commas:** a number of 1,000 or more gets a comma between each group of three digits by itself, also while it counts up: `value="370000"` shows as 370,000. See Large numbers in the Typography guide.
- **Mobile (inside Stats):** 24px padding; the number and its unit are both 48px (38px and 36px in medium); the label is 24px (20px in medium); a description without a label is 18px.

Use Stats to lay out three or four of these with the right gaps and mobile sizes.

Content, from the Figma usage notes:

- Lead with the metric, then an action verb and the value: "150% Faster Detection". Keep the label and description under 120 characters together.
- With the label above, the action word comes first and the number completes it: "Up to 70%", "Find 3x".
- Without a label, write the description so it reads on from the number: "70% of enterprises run more than one vulnerability scanner".
- Three in a row suits impact figures: reductions, time saved, efficiency gains. Four in a row suits mixed figures: counts, capabilities, rankings.

Watch out:

- A year given as the figure ("2026") would show as 2,026. Put years in the label or description.
- White on `qualys-blue` is 3.8:1, which is enough for the large number and label but not for small text. Keep the description short and never put anything essential only there.
