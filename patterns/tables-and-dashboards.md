# Tables and dashboards

## When

**A table** when people compare items across columns: orders by amount and date, sites by count and last visit, members by role. If people only pick one item and open it, use [list–detail](list-detail.md); if the items are images, use a grid.

**A dashboard** when people open a screen to answer one question at a glance ("how is this season going?") before they go into the data. Not a home screen by default: when nobody needs the numbers, open the app on the work itself.

## Anatomy

```
Table, desktop (≥ 700px)                                Phone (< 700px): rows become a list
┌───────────────────────────────────────────────────┐   ┌────────────────────────┐
│ 🔍 Search sites   Status: All ▾        ⚙  [New site]│   │ 🔍 Search sites     ⏷ ＋ │
├───┬──────────────┬─────────┬────────────┬────────┬─┤   ├────────────────────────┤
│ ☐ │ Site         │ Kestrels│ Last visit▾│ Status │ │   │ North gate          14 │
├───┼──────────────┼─────────┼────────────┼────────┼─┤   │ 22 Nov 2026 · Complete │
│ ☐ │ North gate   │      14 │ 22 Nov 2026│ ● Done │⋯│   ├────────────────────────┤
│ ☐ │ East ridge   │       0 │ 19 Nov 2026│ ○ Open │⋯│   │ East ridge           0 │
│ ☐ │ Low moor     │       – │ –          │ ○ None │⋯│   │ 19 Nov 2026 · Open     │
├───┴──────────────┴─────────┴────────────┴────────┴─┤   └────────────────────────┘
│ 1–50 of 318 sites                             ‹  › │
└───────────────────────────────────────────────────┘

Dashboard
┌───────────────────────────────────────────────────┐
│ Season 2026                    [ 7 days | Season ] │  title and one time range
│ ───────────   ───────────   ───────────            │
│ Kestrels      Sites visited  Surveys               │  the answer as a few numbers
│ 1,284         42 of 61       118                   │
│ ↑ 12% more    ↓ 3 fewer      Same as 2025          │
│ ┌───────────────────────────────────────────────┐ │
│ │ one chart, only if the shape over time is the │ │
│ │ answer                                        │ │
│ └───────────────────────────────────────────────┘ │
│ Recent surveys                           See all → │  the table the numbers come from
└───────────────────────────────────────────────────┘
```

Table parts: a **toolbar**, a sticky **header row**, **rows**, a **footer** with the count and paging. Dashboard parts, only those the question needs: the **time range**, the answer as a few numbers or one sentence, at most **one chart**, and the **table** the numbers come from.

## Rules

### Columns

- The first column is the item's **identity** (name, title, number) and holds the link to its detail. Five to eight columns by default; the rest live in the detail or behind a view-options menu (`sliders-horizontal`).
- Text starts at the leading edge. **Numbers are end-aligned** with `font-variant-numeric: tabular-nums`, and so is their header. One number of decimals per column. Put the unit in the header ("Area (ha)"), not in every cell.
- Zero is "0". A **missing value is an en dash** ("–") with a hidden "No data" for screen readers, never 0 and never an empty cell. Negative numbers use a real minus sign ("−12"); red only when the value is bad news, and never as the only signal.
- Dates: one format per column. Tables that people sort and compare by date use the absolute date ("22 Nov 2026") in a `<time>` element. Format dates and numbers with `Intl.DateTimeFormat` and `Intl.NumberFormat` in the interface language.
- **Status is a small dot plus a word:** a `--space-8` circle and the word in `--color-label`. Colour only states that need attention or mean done: red (failed, overdue), orange (needs attention), green (complete). Every other state is a `--color-label-tertiary` dot, in plain and colourful projects alike; a state that means nothing has happened yet ("Not started") is a hollow ring of the same colour, so it differs from an open one by more than its word. A colourful project may give up to two more neutral states a hue from blue, indigo or purple. Never yellow or teal for a dot (under 2:1 on white). Not a filled pill in every row: a column of pills is a colour wash.
- Values people compare stay in `--color-label`. Only supporting metadata (ids, "updated by") takes `--color-label-secondary`.
- Widths: the identity column takes the free space; number, date and status columns fit their content and never wrap. Text truncates to one line with an ellipsis only when the row's detail shows it in full; ids and file names keep their start and end. Never truncate a number.

### Header row

- `--text-footnote` in its emphasized weight, `--color-label-secondary`, sentence case, noun phrases ("Last visit"). Height `--row-height-dense`. Sticky at the top of the table's scroll area, on the table's opaque surface.
- A sortable header is a `<button>` inside the `<th>`. One column is sorted at a time. The first click sorts text A–Z and numbers and dates largest or newest first; a second click reverses; there is no third "unsorted" state. Missing values sort last in both directions. Only the sorted column shows an indicator (`caret-up` ascending, `caret-down` descending, `--icon-size-sm`), its label turns `--color-label`, and only its `<th>` carries `aria-sort`.
- Sort, filters and page live in the URL, so a view can be linked and Back works.

### Rows

- Height: `--row-height` (52 / 32px). Use `--row-height-dense` (44 / 24px) for one-line tables with more than about twenty rows on screen. Set it as `height` on the cells with `box-sizing: border-box`; in a table that acts as a minimum, so wrapped text still grows the row.
- Column spacing comes from cell padding: `--pad-row-x` on both sides of every cell. **No vertical lines** between columns.
- Rows are separated by **1px `--color-separator` hairlines**. Zebra striping (`--color-fill-quaternary` on even rows, no hairlines) is for wide tables of nine columns or more, where the eye travels far along a row. Never both.
- **The row opens the item.** The real link is the identity cell's `<a>`; a click anywhere on the row follows it. Rows that open something show `--color-fill-hover` on hover; rows that don't, show nothing. The detail page gets Back to the table ([navigation.md](navigation.md#the-bar)).
- **Row actions sit in one trailing `dots-three` menu** with an accessible name that includes the item ("More actions for North gate"). It is always visible, not revealed on hover. Not a strip of icon buttons in every row. It may hold two items (the exception to the three-item minimum in [dialogs-and-sheets.md](dialogs-and-sheets.md#menus)); a row with a single action shows it as one borderless icon with its name ("Delete North gate").
- Edit an item in its detail. Cells are editable in place only when the screen is a spreadsheet.
- Totals go in a `<tfoot>` row in the emphasized weight, above a `--color-separator-opaque` line.

### Toolbar

- One row of `--bar-height` directly under the screen's bar, on the same opaque surface as the table, never glass; the bar keeps the title. With destinations in the top bar there is no bar title, so the page title (`--text-title-1`) sits above the toolbar ([navigation.md](navigation.md#destinations-in-the-top-bar)). Search leading (it filters as people type, and its placeholder names the scope: "Search sites"), then filters, then the trailing group: view options and the primary action. Controls in it are `--control-height-sm`.
- Up to three filters, each a menu button that shows its value ("Status: Open", `caret-down`). More than three: one "Filters" button (`funnel-simple`) that opens a popover with the rest ([forms.md](forms.md) for its fields). Filters that are on appear as removable chips ([controls.md](../foundations/controls.md#chip)) under the toolbar, with "Clear all".
- State the result next to the filters or in the footer: "42 of 318 sites", in `--text-footnote` `--color-label-secondary`, as a polite live region.
- **One primary action** ("New site") trailing in the toolbar: an accent button at `--control-height-sm` with a text label from 700px, a borderless `plus` icon below. A table of records is the one app screen where creating is the main job, so this is the named exception to "bar actions are borderless icons" ([navigation.md](navigation.md#the-bar)). It is the only filled button on the screen; with it, the sidebar uses grey selection ([color.md](../foundations/color.md#selected-rows-are-a-project-choice)).

### Selection and bulk actions

- Add a leading checkbox column only when there is something to do with several rows at once. The header checkbox selects every row on the page (indeterminate when some are selected); when the page is fully selected, offer "Select all 318".
- Selected rows take `--color-fill-selected`. Shift-click selects a range.
- While anything is selected, the toolbar's content is replaced, at the same height, by the count ("3 selected"), the shared actions (borderless; destructive ones in `--color-red-text`, last) and a Cancel button that clears the selection. Changing the filter or the page clears it too.

### Paging

- Under about 100 rows: show them all.
- **Pages** for data people return to, sort and filter (the default for admin data): a footer with "1–50 of 318" and previous / next buttons (`caret-left`, `caret-right`). No strip of page numbers.
- **"Show 50 more"** for streams read newest first (activity, logs of recent events).
- **Virtual scrolling** only for thousands of rows that people scan continuously (files, log lines). It breaks the browser's find-in-page, so the table's own search becomes required; set `aria-rowcount` and `aria-rowindex`.

### Wide tables and scrolling

- The page never scrolls sideways. The table's own region is the scroller in both directions, so the header sticks to its top and the checkbox and identity columns to its leading edge.
- **The region needs a bounded height:** the screen is a grid of `100dvh` whose table row is `minmax(0, 1fr)`. If the page itself must scroll, the header can't stick; then keep the table under about 20 rows or page it.
- Sticky cells are opaque: set `--table-bg` to the surface the table sits on. Once the table has scrolled sideways, the identity column shows a `--color-separator` line on its trailing edge (toggle a class from the scroller's `scroll` event when `scrollLeft > 0`).

### Density

Data tables in desktop tools are typically compact; a table inside a consumer app follows the app. On touch screens rows grow to 44px by themselves. One density per screen: tiles, chart and table follow the page.

### Dashboards

- **One question per screen.** Write the question down before choosing blocks; a block that doesn't help answer it goes. The calm default (p08): a title row with the range, three or four unboxed numbers, then the table. Add a chart only when the shape over time is the answer. Content within `--width-content-wide`, blocks `--space-32` apart.
- **Plain by default.** The page is `--color-bg`; colour sits only on small marks that carry meaning (a status dot, a change arrow, a chart series). No tinted tiles, gradient headers or coloured card backgrounds. *(voted: p08, the plain panel looked better; inferred: large washes disliked)*
- **Stat tiles:** three to five. Each has a label (`--text-subheadline`, `--color-label-secondary`), the value (`--text-title-1`, `tabular-nums`), and one line of change (`--text-footnote`): an arrow (`arrow-up`, `arrow-down`), the change in words, and the period it compares with ("12% more than the 2025 season"). Colour the change `--color-green-text` when it is good news, `--color-red-text` when bad, `--color-label-secondary` when neither. More is not always good: rising errors are red.
- A tile that only reports is text on the page with a `--color-separator` hairline above it. A tile that opens a detail is an object: `--color-bg-secondary`, `--radius-group`, `--pad-group`, hover, and the whole tile is the link. Don't box tiles that go nowhere.
- **One time range for the whole screen:** a segmented control for two to four ranges ("7 days", "30 days", "Season"), a menu for more, trailing in the title row. Every tile, chart and table follows it. Show when the data was last updated ("Updated 09:41") in `--text-footnote` beside it. The screen's bar keeps the title ("Overview"); the title row in the content names the period ("Season 2026"), not the screen again.
- **Charts are plain.** At most one main chart per screen. Every mark (bar, area, line, dot) uses the `-text` colours, which pass 4.5:1 on every layer in every theme; lines are 2px. In a plain project a single series is `--color-accent-text`; colour by series only in a colourful one, in the order blue, indigo, teal, purple, pink. Red, orange and green only for series that mean bad, warning and good. A comparison series (last period) is `--color-label-tertiary`, drawn as an outline bar, or as a dashed 2px line on phones and beyond about twelve points, where outlines turn busy. The current series carries the colour. Areas may fill at 20% of the line colour under the line. At most five series; fold the rest into "Other".
- Axis labels in `--text-caption-1` `--color-label-secondary`; horizontal grid lines only, in `--color-separator`; bar charts start at zero. **Label series directly** at the end of the line or on the bar; a legend only when labels can't fit, above the chart at the leading edge. No 3D, gradient fills, drop shadows or glow; bar corners at most `--radius-xs`.
- Every chart has a sentence that states what it shows (its `<figcaption>`) and the same numbers as a table, visible or behind "Show as table". A tooltip on hover or focus adds precision; it is never the only way to read a value.
- The recent-items table follows the table rules above, without toolbar, checkboxes or paging: five to ten rows and a "See all" link (`arrow-right`) to the full table.

## Narrow screens

- Below 700px a table of **up to three short columns stays a table**: the identity and the one or two values people came for.
- **Anything wider becomes a list of two-line rows** (`--row-height-2line`): plain full-width rows with inset hairlines, as in [list–detail](list-detail.md#list-rows). The identity is the title in `--text-body` at its regular weight, the key value trails with its unit or label when the number alone is ambiguous ("14 kestrels"), and two or three more values sit on the second line joined by " · " in `--text-subheadline` `--color-label-secondary`. The rest waits in the detail. Render a real list from the same data; don't restyle table cells as blocks, which drops the table semantics.
- **Sideways scrolling is acceptable only when comparing across many columns is the point** (a matrix of species by site). Then keep the identity column sticky and no wider than 40% of the screen, and let the next column be visibly cut off so people see there is more.
- The list has no header row, so sorting moves into a "Sort by" menu, and sort and filters share one `funnel-simple` button in the bar that opens a sheet. Search stays visible. The primary action is the `plus` icon.
- Selecting several rows needs a mode: a "Select" text button in the bar shows the checkboxes; the shared actions appear in a bar that replaces the tab bar while the mode is on (same height, opaque `--material-bar-solid`, because it may hold a red action); Done ends the mode and brings the tab bar back.
- List rows have no More button: a row's actions live on its detail screen (the web has no swipe actions to hide them behind).
- Paging becomes "Show 50 more".
- Stat tiles go two-up, and one-up at 320px or whenever a value would wrap (`repeat(auto-fit, minmax(9rem, 1fr))`). The chart keeps its full width and a readable height, with fewer axis labels rather than smaller ones.

## States

General empty, loading and error rules: [states.md](states.md). What is specific here:

- **No rows match:** the toolbar and the header row stay; the message sits inside the table body ("No sites match these filters") with a "Clear filters" action.
- **Nothing yet (table):** no toolbar and no header row over nothing. The empty state replaces both and carries the primary action as the screen's one accent button.
- **Nothing yet (dashboard):** one first-use empty state in place of the blocks ([states.md](states.md#empty)), with the action that produces the first data. Not a screen of "–" tiles and empty axes.
- **Loading:** the first time, the toolbar and header row appear at once and rows fill in. On sort, filter or page changes keep the old rows (`aria-busy="true"` on the table) and show a thin progress line under the header until the new ones arrive; never blank the table in between.
- **Error:** an inline message with "Try again" in the table body, or in the one tile or chart that failed. The other blocks keep working.
- **No data in the range:** a tile shows "–", not 0. A chart keeps its axes and says "No counts in this period" in the plot area; it doesn't draw a flat line as if zero had been measured.
- **Period still running:** compare like with like and say so ("12% more than at this point in 2025"), so a low number isn't read as a drop.
- **Long content:** names truncate on one line in compact, wrap to two in comfortable; headers never wrap onto values; at 200% zoom the table falls into the narrow layout by itself.

## Web translation

```html
<div class="toolbar">
  <search><input type="search" placeholder="Search sites" aria-label="Search sites"></search>
  <button class="menu-btn" aria-haspopup="menu" aria-expanded="false">Status: All <i class="ph ph-caret-down" aria-hidden="true"></i></button>
  <p class="count" role="status">42 of 318 sites</p>
  <a class="btn btn-primary btn-sm" href="/sites/new">New site</a>
</div>
<div class="table-scroll" role="region" aria-labelledby="sites-cap" tabindex="0">
  <table>
    <caption id="sites-cap" class="visually-hidden">Sites, 2026 season, sorted by last visit, newest first</caption>
    <thead>
      <tr>
        <th scope="col" class="col-check"><input type="checkbox" aria-label="Select all sites on this page"></th>
        <th scope="col" class="col-id"><button>Site</button></th>
        <th scope="col" class="num"><button>Kestrels</button></th>
        <th scope="col" aria-sort="descending"><button>Last visit <i class="ph ph-caret-down" aria-hidden="true"></i></button></th>
        <th scope="col">Status</th>
        <th scope="col"><span class="visually-hidden">Actions</span></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="col-check"><input type="checkbox" aria-label="Select North gate"></td>
        <th scope="row" class="col-id"><a href="/sites/north-gate">North gate</a></th>
        <td class="num">14</td>
        <td><time datetime="2026-11-22">22 Nov 2026</time></td>
        <td><span class="status"><span class="dot dot-green" aria-hidden="true"></span>Complete</span></td>
        <td><button class="icon-btn" aria-haspopup="menu" aria-label="More actions for North gate"><i class="ph ph-dots-three" aria-hidden="true"></i></button></td>
      </tr>
      <tr>… <td class="num"><span aria-hidden="true">–</span><span class="visually-hidden">No data</span></td> …</tr>
    </tbody>
  </table>
</div>

<dl class="stats">
  <div class="stat">
    <dt>Kestrels counted</dt>
    <dd class="value">1,284</dd>
    <dd class="change good"><i class="ph ph-arrow-up" aria-hidden="true"></i>12% more than the 2025 season</dd>
  </div>
</dl>
<figure class="chart">
  <svg role="img" aria-labelledby="c-cap">…</svg>
  <figcaption id="c-cap">Kestrels counted per week, 2026 against 2025.</figcaption>
  <details><summary>Show as table</summary><table>…</table></details>
</figure>
```

```css
/* The scroller needs a bounded height: the view is a grid that fills the window */
.table-view   { display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; height: 100dvh; }  /* bar, toolbar, scroller, footer */
.table-scroll { overflow: auto; min-height: 0; }
table  { width: 100%; border-collapse: separate; border-spacing: 0;         /* collapsed borders don't travel with sticky cells */
         --table-bg: var(--color-bg); --col-check: calc(var(--icon-size) + 2 * var(--pad-row-x)); }
/* cells that hold only a control (checkbox, menu button): padding-block: 0, so the control fits a dense row */
th, td { box-sizing: border-box; height: var(--row-height); padding: var(--space-4) var(--pad-row-x);
         text-align: start; border-block-end: 1px solid var(--color-separator); background: var(--table-bg); }
thead th   { position: sticky; inset-block-start: 0; z-index: 2; height: var(--row-height-dense); white-space: nowrap; }
.col-check { position: sticky; inset-inline-start: 0; z-index: 1; width: var(--col-check); }
.col-id    { position: sticky; inset-inline-start: var(--col-check); z-index: 1; }   /* 0 when there is no checkbox column */
thead :is(.col-check, .col-id) { z-index: 3; }
.num { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* Row states are laid over the opaque cells, so sticky cells keep them */
tbody tr:hover > *                    { background: linear-gradient(var(--color-fill-hover) 0 0) var(--table-bg); }
tbody tr:has(.col-check :checked) > * { background: linear-gradient(var(--color-fill-selected) 0 0) var(--table-bg); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: var(--space-24); }
```

- This is a plain `<table>`: Tab moves through the toolbar, the sortable headers, then each row's checkbox, link and menu button. Use `role="grid"` and arrow-key cell navigation only for a spreadsheet with editable cells.
- A click on the row calls the identity link; the checkbox and the menu button stop the click from reaching the row.
- `/` focuses the table's search when focus isn't in a text field; Ctrl/⌘ + F stays with the browser.
- Draw charts as SVG with `currentColor` and the tokens, so they follow theme and contrast settings. A chart library is fine if it takes its colours from the tokens.

Live example: [`examples/patterns/tables-and-dashboards.html`](../examples/patterns/tables-and-dashboards.html) (`?view=dashboard`, `?view=table` and its states).

## Don't

- Don't use a table for items nobody compares, or cards for data people do compare.
- Don't draw vertical lines, a border around every cell, or hairlines and zebra stripes together.
- Don't centre numbers, or mix units and decimals in one column.
- Don't show a missing value as 0 or as an empty cell.
- Don't put a coloured pill in every row, give every status its own hue, or use colour as the only status signal.
- Don't put more than one menu button's worth of actions in a row, and don't hide row actions until hover.
- Don't open a row's detail in a modal over the table on desktop.
- Don't let the page scroll sideways, or shrink a ten-column table to fit a phone.
- Don't build a dashboard as a grid of cards, or reach for tiles + chart + table because dashboards usually look like that. Start from the question.
- Don't use tinted tiles, gradient fills, 3D, donut charts with a number in the hole for decoration, or a legend where direct labels fit.
- Don't state a change without the period it compares with, or invent numbers to fill a tile.

## Related

[list-detail.md](list-detail.md) · [navigation.md](navigation.md) (the app shell, Back from a detail page) · [states.md](states.md) · [forms.md](forms.md) (filter fields) · [dialogs-and-sheets.md](dialogs-and-sheets.md) (menus, confirming bulk deletes) · foundations: [layout-and-spacing](../foundations/layout-and-spacing.md) (density), [color](../foundations/color.md), [controls](../foundations/controls.md), [typography](../foundations/typography.md), [icons](../foundations/icons.md), [accessibility](../foundations/accessibility.md) · HIG digest: [lists-and-tables](../research/hig-digest/lists-and-tables.md), [toolbars](../research/hig-digest/toolbars.md), [search-fields](../research/hig-digest/search-fields.md), [menus](../research/hig-digest/menus.md)
