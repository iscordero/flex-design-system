# StandardTable


The standard table: a plain table of copy: a header row, then rows of text, in a white card. Use it for information that reads across, such as module overviews, plan details, specifications and schedules. It has the same parts as MarketingTable (a header row group and a body row group, each cell labeled with its column on phones) without the photo header, row icons or featured column. To set requirements beside what Qualys offers, use MarketingTable; to compare Qualys with competitors, FeatureMatrix or DetailComparison.

**Provide:** `columns` (titles, or `{ title, width, align }`) and `rows` (one array of cells per row, in column order, or `{ cells }`). Optionally `size`, `striped`, `rowHeaders`, `columnSizing` and a `label` naming the table for screen readers.

| Variant | Props | Use it for |
| --- | --- | --- |
| Standard (default) | `size="standard"` | Copy: sentences or short phrases that wrap |
| Compact | `size="compact"` | Data: numbers, short values, many rows |
| Striped | `striped` (with either size) | Long tables, where a tint on every other row helps the eye follow a row across |

**Standard**

- **Card:** `surface-neutral-100` (white), `radius-lg`, `shadow-card`, in the content column (up to 1440px). 24px above the header and below the last row (16px of it inside the row).
- **Columns:** sized by their content (see Column sizing). 24px between columns and 24px inside the card's left and right edges.
- **Header row:** Wix Madefor Text SemiBold 16px, line height 1.3, −1%, `text-primary`, Title Case; 24px below it, a 1px `stroke-neutral-500` rule.
- **Rows:** IBM Plex Sans Regular 16px, line height 1.3, −1%, `text-primary`, 16px above and below, 1px `stroke-neutral-400` rules between rows. Cells align to the top, so a long cell grows its row and the others stay at the top. Text wraps; nothing is cut off.
- **Row headers:** `rowHeaders` makes the first cell of each row its header (SemiBold, read as the row's name).
- **Alignment:** left by default; `align: 'right'` for columns of numbers so the digits line up.

**Compact**

- 14px type (header and rows), numbers in even widths (`tabular-nums`), 8px above and below each row, 12px under the header, 16px between columns and inside the card's edges.
- Each column is at least 96px wide; when they can't all fit, the table scrolls sideways inside the card (the card doesn't grow wider than the content column).

**Striped**

- Every other row, starting with the second, on Ecru (`surface-neutral-300`), edge to edge in the card; the rules between rows are dropped.

## Column sizing

Columns are sized from what is in them, so a column of short values doesn't get the room of a column of sentences, and no column is left with a large empty gap. The rule is computed from the text (no measuring in the browser), so it gives the same result everywhere:

1. **Length.** A column's length is the character count of its longest cell. Its title counts in full up to 16 characters; a longer title counts for half its length (it wraps onto two lines).
2. **Limits.** The length is held between **8** and **48** characters, and is never less than the column's longest word (up to 20 characters). This is how large differences are handled: however long a cell is, the widest column is at most six times the narrowest, and the long text wraps instead of squeezing the others.
3. **Share.** Each column gets its length divided by the sum of the lengths, as a share of the row. Columns grow and shrink together as the table does.
4. **Short content stays on one line.** A column of up to 16 characters never gets less than its content needs, or an equal share of the row if that is smaller. When room runs short, the long columns wrap first.
5. **No stretching into gaps.** The card is at most twice as wide as its content needs. A table of short values sits narrower than the content column, at its left edge; once that width reaches three quarters of the column, the table fills the column.

| Example (1440px) | Lengths | Column widths | Result |
| --- | --- | --- | --- |
| #, Control, What It Checks (140 characters), Status | 8 : 16 : 48 : 8 | 121 : 242 : 725 : 121px | Short columns on one line, the long one on two |
| The same with equal columns | — | 302px each | The long column wraps to four lines; 290px empty beside "#" |
| ID, Finding (560 characters), Fixed | 8 : 48 : 8 | 154 : 924 : 154px | The finding wraps to five lines; ID and Fixed stay narrow |
| Plan, Seats, Price (short values) | 10 : 9 : 8 | 176 : 158 : 141px | The card is 571px wide instead of 1328px |
| Six columns of mixed copy | 24 : 48 : 22 : 14 : 20 : 11 | 194 : 387 : 178 : 134 : 161 : 106px | Fills the column; the widest gap in any column is 67px |

- **Set a column by hand** only when you must: `width: "200px"` fixes that column and the rest still share what is left by content.
- **Equal columns:** `columnSizing="equal"` gives every column the same share and the full width, for tables that compare like with like. A number `width` on any column (a share, such as `2`) does the same and uses the shares as given.
- **Check it:** `node ds/test/tablefit.js` renders short, long and very uneven tables at 1920, 1440, 1024 and 768px and checks every point above, and that nothing spills out of its cell.

**Columns: minimum and maximum.** Standard: **2 to 6** columns, so each keeps about 200px for wrapping copy in the content column. Compact: **2 to 8**, because short values need less room and the table scrolls when it must. Columns past the maximum are left out (with a console warning). With one column, use a list instead. Split wider content into two tables.

**Mobile (the table narrower than 768px)**

- A standard table also stacks sooner when its columns would average under 128px: five columns under 856px, six under 1008px. So a wide table doesn't squeeze its columns on a tablet.
- **Standard:** each row becomes a block: its first cell as a title (SemiBold 18px), then every other cell under its column name (SemiBold 14px `text-secondary`). The header row is kept for screen readers only. 16px between rows, with the same rules (or stripes) between them.
- **Compact:** the grid stays and scrolls sideways; columns are at least 120px, and the first column stays in place with a 1px rule on its right while the others scroll under it.

**Accessibility:** `role="table"` with header and body row groups, `columnheader` and `cell` (or `rowheader` with `rowHeaders`); name it with `label`. A compact table's scroll area is focusable, so it can be scrolled with the arrow keys, and is named "… scrolls sideways".

**Content:** keep cells short; a cell over about 200 characters belongs in body copy. Title Case for column titles, sentence case in cells.
