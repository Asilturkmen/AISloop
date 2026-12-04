# Navigation

## When

The top level of an app: how people move between its sections, how they know where they are, and how they get back. Covers the sidebar, the tab bar, destinations in the top bar, and the bar itself.

Not for a landing page's nav ([landing-page.md](landing-page.md)), the panes of a split view ([list-detail.md](list-detail.md)), the pane list of settings ([settings.md](settings.md)), or menus and sheets ([dialogs-and-sheets.md](dialogs-and-sheets.md)).

## Anatomy

```
Sidebar (≥ 700px)                               Phone (< 700px): tab bar
┌────────────┬─────────────────────────────┐    ┌──────────────────────┐
│ ◆ Kestrel  │ ◧        Notes        🔍 ⋯  │    │        Notes     🔍 ☺│  bar
│            ├─────────────────────────────┤    ├──────────────────────┤
│ ▣ Notes    │                             │    │                      │
│ ◻ Sightings│  content                    │    │  content             │
│ ◻ Maps     │                             │    │                      │
│ Notebooks  │                             │    │                      │
│ ◻ Moorland │                             │    ├──────────────────────┤
│ ☺ Ada Okoye│                             │    │  ▣      ◻      ◻     │  tab bar:
└────────────┴─────────────────────────────┘    │ Notes Sightings Maps │  icon + label
 brand, sections, account    bar + content      └──────────────────────┘

Destinations in the top bar (≥ 700px)
┌──────────────────────────────────────────────┐
│ ◆ Kestrel   (Notes)  Sightings  Maps    🔍 ☺ │  wordmark, 2–5 links, search, account
├──────────────────────────────────────────────┤
│  content, full width                         │
└──────────────────────────────────────────────┘
```

## Rules

### Choose one structure

| The app has | From 700px | Below 700px |
|---|---|---|
| One destination | No navigation: a bar with the title | The same |
| 2–5 peer sections, each a full-width page (a dashboard, a library, a shop) | Destinations in the top bar | Tab bar |
| Sections plus collections people make (folders, notebooks, projects), or more than five sections, or a tool built from panes | Sidebar | Tab bar for up to five sections, the collections as a list inside their section. More than five sections: the sidebar becomes the first screen of a stack |

- One navigation system per level. Never a sidebar and top-bar destinations and a tab bar for the same destinations at once.
- **Same destinations at every width**: same names, same order, same icons. Only the container changes.
- No drawer behind a menu button (`list`) as an app's main navigation on phones. It hides where you are and what else exists; a tab bar or a stack shows both.
- A destination is a place (a noun: "Sightings"), never an action ("New note"). Actions live in the bar of the screen they act on.
- An empty, offline or failed section still appears. Show it and explain in the content area ([states.md](states.md)); don't disable or hide its item.

### The bar

- `min-height: var(--bar-height)`, three zones: leading (back, sidebar toggle), centre (title), trailing (actions). The title stays centred while both side zones fit in their share; when one side is wider, the title moves over rather than overlap it.
- Title: `--text-headline`, small and centred. It names the place ("Sightings", a notebook's name), never the app. One line; it truncates only because the content below shows the full name. The large-title and leading-title exceptions are in [typography.md](../foundations/typography.md#titles-in-app-ui); with a large title in the content, the bar shows the small one only after the large one has scrolled under it.
- Actions are borderless icons (`regular`, `--icon-size`) in hit areas of `--bar-item-height`, placed edge to edge; a text button and an icon button keep `--space-8` between their hit areas. Use a text button for what an icon can't say ("Edit", "Done"). Most used actions stay visible; below 700px at most two icons plus More (`dots-three`).
- A filled accent button in a bar is rare: at most one, and only when the screen's main action can't be an icon: the trailing confirm of a sheet, and the primary action of a table toolbar ([tables-and-dashboards.md](tables-and-dashboards.md#toolbar)).
- **Back** appears wherever a screen was pushed over its parent and the parent is no longer visible: every pushed level on phones, and on desktop a detail page that replaced a table or a list. `caret-left` plus the parent's title, or "Back" when the button would be wider than a third of the bar; accessible name "Back to Sites". It returns to the parent with its selection, sort, filters, page and scroll intact, and equals the browser's Back. Where the parent stays visible (split view panes) there is no Back. Flows have their own Back: setup steps ([onboarding.md](onboarding.md)) and multi-step sheets ([dialogs-and-sheets.md](dialogs-and-sheets.md#sheet)).
- Surface: a bar that content scrolls under is glass (`--material-bar` with `--material-bar-backdrop`) with a 1px `--color-separator` line below; at the top of the scroll it may be transparent with no line. A bar above a pane that scrolls on its own takes the pane's background. No shadow under bars.
- On glass, every label and icon stays `--color-label`, Back and text buttons included ([materials.md](../foundations/materials.md#text-on-glass)). On an opaque bar (a pane bar) Back is `--color-accent-text`, as in the list–detail example; other text buttons in a bar are plain `--color-label` ([controls.md](../foundations/controls.md#button-styles)).
- The product's name or wordmark appears once: at the top of the sidebar, or leading in a top bar with destinations. Not in every screen's bar.

### Sidebar

- Width `--sidebar-width`; surface `--color-bg-sidebar`, or `--material-menu` glass when content really passes beneath it (the project choice in [materials.md](../foundations/materials.md)). A 1px `--color-separator` line on its inner edge. It stays put while the content scrolls; its own list scrolls between the brand and the account row.
- Rows: `min-height: var(--row-height-sidebar)`, `--radius-selection`, inset `--space-8` from the sidebar's edges, icon (`regular`, `--icon-size`) then label in `--text-body`. Hover `--color-fill-hover`.
- Selected: `fill` icon, label in `--text-body-weight-emphasized`, and the project's selection style (grey `--color-fill-selected`, or the accent with `--color-on-accent`; [color.md](../foundations/color.md#selected-rows-are-a-project-choice)). The selection never disappears while a sub-page of that section is open. With a collection or one of its items open, the collection's own row is selected, not its parent section; on phones the tab of the section that holds the collection stays selected.
- Order: fixed sections first, then collections under a short header (`--text-footnote`, emphasized weight, `--color-label-secondary`, sentence case). At most two levels; deeper structure belongs in the content area.
- Counts trail the label in `--text-footnote`, `--color-label-secondary`, `tabular-nums`. Only counts people act on (unread, due), not totals for decoration.
- On a glass sidebar, section headers and counts use `--color-label` too; `--color-label-secondary` only on the opaque `--color-bg-sidebar`.
- Account and settings: one row pinned to the bottom, outside the scrolling list (`user-circle` or the person's picture, then their name). It opens settings or a short menu. While the sidebar is hidden, a `user-circle` button trailing in the bar takes its place.
- Wherever no sidebar is visible (on phones, and on desktop while it is hidden), the collections appear as a list inside their section.
- Collapse: a `sidebar-simple` button, leading in the bar of the neighbouring pane, with the stable accessible name "Sidebar", `aria-expanded` and `aria-controls`. Remember the state. The sidebar is visible by default from 700px beside a single content pane; in a three-pane split it starts hidden between 700 and 1000px ([list-detail.md](list-detail.md#panes)).

### Tab bar

- Phones only. Three to five tabs; two is acceptable. Never a "More" tab: with more than five sections use the stack. Tabs are places: no actions, and no raised "+" in the middle.
- Each tab: icon (`--icon-size`) above a one-word label (`--text-caption-2`, `--weight-medium`). Labels never wrap or truncate; if one doesn't fit at 320px, find a shorter word.
- Selected: `fill` icon, label in the emphasized weight, and a `--color-fill-selected` capsule behind icon and label. Every tab stays `--color-label`; the bar is glass, so no secondary or accent-coloured text on it.
- Fixed to the bottom, full width, attached to the edge, `min-height: var(--bar-height)` plus `env(safe-area-inset-bottom)`, `--material-bar`, a 1px `--color-separator` line on top. Give the content the same bottom padding so the last row clears the bar.
- Always visible, on pushed screens too. Hidden only under a modal sheet. Never hide it on scroll.
- Each tab keeps its own place (stack and scroll position). Choosing the current tab again returns to that section's first screen.
- New items (something arrived in that section since the person last opened it): a `--space-8` dot in `--color-accent` at the icon's top trailing corner, ringed by 2px of the bar's solid colour (`box-shadow: 0 0 0 2px var(--material-bar-solid)`), so it keeps 3:1 whatever scrolls under the glass. The number goes in the accessible name ("Sightings, 3 new"). No number pills.
- **Floating capsule:** only for three or four tabs over content that runs edge to edge (a map, photos), and only if it fits at 320px. The same bar as a capsule (`--radius-full`), inset `--space-16` from the sides and `max(var(--space-16), env(safe-area-inset-bottom))` from the bottom, with `--shadow-floating` and no separator line: the shadow carries the edge. The content's bottom padding is the bar's height plus twice its inset. Everywhere else the bar is full width.

### Destinations in the top bar

- Wordmark leading, then two to five text links (`--text-body`), then search and account trailing. Fixed, glass, `--bar-height`.
- Current destination: emphasized weight and a `--color-fill-selected` capsule (`--control-height-sm`, `--radius-full`) behind the label. All labels `--color-label`.
- This bar has no title. The page starts with its title leading in `--text-title-1` (`--text-large-title` only for a home screen that is a destination of its own; [typography.md](../foundations/typography.md#titles-in-app-ui)), or with none when the current link already names the page. Either way there is one `<h1>`, visually hidden if needed. Breadcrumbs, when the depth calls for them, sit in a row at the top of the content, above that title.
- Below 700px the links leave the bar and become the tab bar; the bar keeps the screen's title and actions.

### Deeper levels

- Phones: each level pushes a screen with Back. Desktop: the sidebar plus panes show two levels at once; a page that replaces its parent gets Back (above), and breadcrumbs from three levels.
- Breadcrumbs only on desktop, and only when the content is really three or more levels deep (folder in folder, organisation → project → item). They take the title's place, leading in the bar: ancestors as links in `--color-label` (regular weight), `caret-right` between them (`--icon-size-sm`, `--color-label`), the current level last in the emphasized weight, not a link. The content below doesn't repeat that title as a heading. When the row gets long, collapse the middle into a `dots-three` menu before the current level truncates; if the current name still doesn't fit, the content shows it in full as its heading. With destinations in the top bar, the breadcrumb row sits at the top of the content and Back, when there is one, leads that row. Below 700px the back button replaces them.

### Search

- One place to search the whole app: trailing in the bar on desktop (a `magnifying-glass` button that opens a field, or the field itself). A field at the top of the sidebar only filters the sidebar (more than about eight items).
- `/` focuses the search of the list or table on screen; with none, the app search. Leave Ctrl/⌘ + F to the browser (D-014).
- Phones: the field sits above the list it searches. A search tab (last tab, `magnifying-glass`) only when searching is a way of browsing the product, not a filter.
- The placeholder names the scope: "Search sightings".

### URLs and history

- Every destination and every pushed level has its own URL. Reloading or sharing it opens the same place with the same item selected.
- The browser's Back and the app's back button do the same thing. Changing section adds a history entry; opening and closing the sidebar does not.
- Page `<title>`: the view's title first, then the product ("Sightings · Kestrel").

## Narrow screens

Below 700px the sidebar or the top-bar links become the tab bar (or, past five sections, the first screen of a stack with chevron rows, as in [list-detail.md](list-detail.md#narrow-screens)). Account and settings move to a `user-circle` button, trailing in the bar of each top-level screen; they are a tab only when the profile is a section people visit daily. With `viewport-fit=cover` the top bar adds `env(safe-area-inset-top)`, the tab bar the bottom inset, and in landscape bars and the content gutter add the side insets (`max(var(--gutter), env(safe-area-inset-left))`). A desktop window at 200% zoom gets this layout too, so the tab bar must work with a mouse and a keyboard.

**Density:** a compact app is compact only from 700px. Below that it is comfortable: a phone is touched and read at arm's length, and 13px body text is too small there. Bars keep `--bar-height` in both.

## States

- **Loading a section:** the navigation responds at once: the selection moves, the title changes, the content area loads ([states.md](states.md)). Never block the chrome.
- **Long names:** sidebar labels stay on one line and truncate; the destination shows the full name. Section names are short enough never to truncate.
- **Many collections:** the sidebar's list scrolls by itself; the brand and the account row stay put.
- **Nothing in a section, offline, failed:** the item stays; the content area explains. A section a person has no access to is absent, not greyed out.

## Web translation

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<a class="skip-link" href="#content">Skip to content</a>
<div class="shell">
  <nav class="sidebar" id="sidebar" aria-label="Primary">
    <p class="brand">Kestrel</p>
    <div class="sidebar-list">
      <ul>
        <li><a href="/notes" aria-current="page"><i class="ph-fill ph-notebook" aria-hidden="true"></i>Notes</a></li>
        <li><a href="/sightings"><i class="ph ph-binoculars" aria-hidden="true"></i>Sightings <span class="count">3<span class="visually-hidden"> new</span></span></a></li>
      </ul>
      <h2 class="side-header" id="sh-books">Notebooks</h2> <ul aria-labelledby="sh-books">…</ul>
    </div>
    <a class="account" href="/settings"><i class="ph ph-user-circle" aria-hidden="true"></i>Ada Okoye</a>
  </nav>
  <main id="content" tabindex="-1">
    <header class="bar">
      <div class="bar-start"><button type="button" aria-label="Sidebar" aria-expanded="true" aria-controls="sidebar"><i class="ph ph-sidebar-simple" aria-hidden="true"></i></button></div>
      <h1 tabindex="-1">Notes</h1>
      <div class="bar-end"><button type="button" aria-label="Search" aria-keyshortcuts="/"><i class="ph ph-magnifying-glass" aria-hidden="true"></i></button></div>
    </header>
    …
  </main>
  <nav class="tabbar" aria-label="Primary">
    <a href="/notes" aria-current="page"><i class="ph-fill ph-notebook" aria-hidden="true"></i><span>Notes</span></a>
    <a href="/sightings" aria-label="Sightings, 3 new"><i class="ph ph-binoculars" aria-hidden="true"></i><span>Sightings</span></a>
  </nav>
</div>
```

```css
.shell   { display: grid; grid-template-columns: var(--sidebar-width) minmax(0, 1fr); min-height: 100dvh; }
.sidebar { position: sticky; top: 0; height: 100dvh; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }  /* brand, list, account */
.sidebar-list { overflow: auto; overscroll-behavior: contain; }
.bar     { box-sizing: border-box; display: grid; align-items: center; position: sticky; top: 0;
           grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr);   /* the sides keep their buttons; the title gives way */
           min-height: calc(var(--bar-height) + env(safe-area-inset-top)); padding-top: env(safe-area-inset-top);
           background: var(--material-bar); -webkit-backdrop-filter: var(--material-bar-backdrop); backdrop-filter: var(--material-bar-backdrop); }
.bar h1  { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: center; }
.bar-end { justify-self: end; display: flex; }  .tabbar { display: none; }
@media (max-width: 699.98px) {
  .shell   { grid-template-columns: minmax(0, 1fr); }
  .sidebar { display: none; }
  .tabbar  { box-sizing: border-box; display: flex; position: fixed; inset: auto 0 0;
             min-height: calc(var(--bar-height) + env(safe-area-inset-bottom)); padding-bottom: env(safe-area-inset-bottom);
             background: var(--material-bar); -webkit-backdrop-filter: var(--material-bar-backdrop); backdrop-filter: var(--material-bar-backdrop);
             border-top: 1px solid var(--color-separator); }
  .tabbar a { flex: 1; display: grid; justify-items: center; align-content: center; gap: var(--space-2); }
  main     { padding-bottom: calc(var(--bar-height) + env(safe-area-inset-bottom)); }
}
```

- Navigation is links (`<a>`) in a `<nav>`, with `aria-current="page"` on the current section. Not `role="tablist"`: that is for panels inside one page. Two `<nav>` elements for the same destinations get the same label, and the one that is hidden is `display: none`, so only one is ever exposed.
- The bar sits inside `<main>`, so the skip link lands on the title and the `<header>` is not a page banner. The skip link is the first focusable element and becomes visible on focus. In a sidebar, Up, Down, Home and End also move between items.
- After a client-side navigation: update `document.title`, move focus to the `<h1>`, and keep scroll positions per section.
- The bar's min-height includes the safe-area padding, so it holds in both box models (most resets use `border-box`).
- A compact app, in `<head>` so the first paint is right. Don't also set `data-density` in the HTML:

```html
<script>
  var narrow = matchMedia('(max-width: 699.98px)');
  var setDensity = function () { document.documentElement.dataset.density = narrow.matches ? 'comfortable' : 'compact'; };
  setDensity(); narrow.addEventListener('change', setDensity);
</script>
```

Live example: [`examples/patterns/navigation.html`](../examples/patterns/navigation.html) (sidebar, tab bar, top-bar destinations, breadcrumbs). The panes and the phone stack: [`examples/patterns/list-detail.html`](../examples/patterns/list-detail.html).

## Don't

- Don't use a drawer behind a menu button as the main navigation of an app.
- Don't put actions, a "+" or a "More" overflow in the tab bar, and don't hide it on scroll or on pushed screens.
- Don't disable or hide a section because it is empty.
- Don't title a bar with the app's name, or repeat the logo in every bar.
- Don't show breadcrumbs on a phone, or for a hierarchy two levels deep.
- Don't wrap the app in fake window chrome (title bar, traffic lights) to make it feel native.
- Don't break the browser's Back, or keep the place only in memory without a URL.

## Related

[list-detail.md](list-detail.md) (split panes, the phone stack) · [tables-and-dashboards.md](tables-and-dashboards.md) (the toolbar under the bar) · [settings.md](settings.md) · [landing-page.md](landing-page.md) (marketing nav) · [dialogs-and-sheets.md](dialogs-and-sheets.md) (menus) · [states.md](states.md) · foundations: [typography](../foundations/typography.md#titles-in-app-ui), [materials](../foundations/materials.md), [icons](../foundations/icons.md), [controls](../foundations/controls.md), [layout-and-spacing](../foundations/layout-and-spacing.md), [accessibility](../foundations/accessibility.md) · HIG digest: [tab-bars](../research/hig-digest/tab-bars.md), [sidebars](../research/hig-digest/sidebars.md), [toolbars](../research/hig-digest/toolbars.md), [search-fields](../research/hig-digest/search-fields.md), [layout](../research/hig-digest/layout.md)
