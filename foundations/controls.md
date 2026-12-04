# Controls

## When

Buttons, switches, segmented controls, checkboxes, search fields, chips: the small parts every screen is built from. Text fields and whole forms are in [patterns/forms.md](../patterns/forms.md); menus in [patterns/dialogs-and-sheets.md](../patterns/dialogs-and-sheets.md).

## Rules

### Button styles

Preference is shown by style, never by size: the main action and the one beside it are the same height.

| Style | Surface and text | Use |
|---|---|---|
| **Primary** | `--color-accent`, text `--color-on-accent`; hover `--color-accent-hover`, pressed `--color-accent-pressed` | The one main action. At most one per screen ([checklist.md](../checklist.md)); many app screens have none |
| **Grey** | `--color-fill-secondary`, text `--color-label`. In a dialog, sheet or popover, and beside a destructive button: the layer surface below | The action beside the primary one, or a lone action that isn't the point of the screen: "Cancel", "Try again", "Clear search" |
| **Tinted** | `--color-accent-tint`, text `--color-accent-text`. Not on `--color-bg-tertiary` (4.4:1 in dark) | Rare: a second action that belongs to the accent action (a "View" beside "Buy"). Never two on a screen |
| **Text** | No surface, text `--color-accent-text`. A standalone text button underlines on hover; a link inside a sentence is always underlined (colour alone is not a signal) | A low-weight action inside content: "Undo" in a toast, "Forgot password?", "See all". On a landing hero the secondary action is a text link in `--color-label` (`--color-on-media` over an image) with `arrow-right` |
| **Plain** | No surface, text `--color-label` | Text actions in a bar: "Cancel", "Edit", "Skip", "Back", and "Done" where nothing is saved. The one exception: the Back button of a screen's bar is `--color-accent-text` when that bar is opaque ([navigation](../patterns/navigation.md#the-bar)) |
| **Destructive** | Text `--color-red-text` on the layer surface below | Delete, remove, discard. Never red-filled, never the accent, never on a translucent `--color-fill` surface ([color.md](color.md#meaningful-colours)) |
| **Outlined** | 1px `--color-border-control`, text `--color-label` | Third-party sign-in only ([forms.md](../patterns/forms.md#sign-in-family)) |
| **Icon** | No surface, icon `--color-label`; hover `--color-fill-hover`, pressed `--color-fill-selected` | Bar and toolbar actions, row menus. Always an accessible name |

**The layer surface** of a destructive button, and of a grey button where the table says so, is the next background layer above what the button sits on. Red text is verified on each of them.

| The button sits on | Its surface |
|---|---|
| `--color-bg` | `--color-bg-secondary` |
| `--color-bg-grouped`, a card (`--color-bg-secondary`, `--color-bg-grouped-item`), `--color-bg-elevated` | `--color-bg-tertiary` |
| `--color-bg-elevated-grouped` (a sheet of grouped rows) | `--color-bg-elevated-grouped-item` |

- Inside a card on `--color-bg-elevated-grouped` nothing lighter exists in dark: a destructive action there is a row ([settings.md](../patterns/settings.md#rows)), not a button.
- The thing people act on looks like an object: a surface with a shape and a hit area. Text and plain buttons are for bars and for low-weight actions inside content, not for a screen's main action. *(observed)*
- Hover and pressed for every style without its own tokens: lay `--color-fill-hover` or `--color-fill-selected` over the button's surface (`background-image: linear-gradient(var(--color-fill-hover) 0 0)`), so it works on any layer.

### Disabled and working

- **Disabled:** surface `--color-fill-tertiary`, text `--color-label-tertiary`, no hover, `disabled` or `aria-disabled="true"`. Say nearby why it is disabled, or leave it enabled and explain on press ([forms.md](../patterns/forms.md#buttons-and-submitting)). `aria-disabled` keeps the button reachable by keyboard; use it when people need to find the button to learn what is missing.
- **Working:** the button keeps its style (a primary button stays accent); the disabled colours are for a control that is unavailable, not for one that is working. Set `min-inline-size` to the button's current width (it may grow, never shrink), show a spinner (`aria-hidden="true"`) before the label, change the label to what is happening ("Adding site…"), set `aria-disabled="true"` (with a class such as `is-working`, so the disabled colours stay off) and ignore further presses. The button keeps focus. A small button in a bar (a sheet's "Save") shows the spinner in place of its label, keeps its width, and takes the accessible name "Saving…".
- While it works, put `aria-busy="true"` on the form or the sheet body, not on the button. Leave the fields as they are and ignore input to them; don't add `disabled` or `inert` to a field that may hold focus. Announce the result through the page's `role="status"` region ([states.md](../patterns/states.md#loading)).

### Button size and shape

- Height `--control-height`; `--control-height-sm` for a button inside a bar or a row; `--control-height-lg` for the one prominent action of a landing hero or an action sheet.
- Padding `--space-20` at the sides (`--space-12` at the small size). Radius `--radius-control`: a capsule in comfortable, 8px in compact.
- Label: `--text-body` in its emphasized weight. A verb and what it acts on, sentence case: "Add site", "Send reset link". Write a label that fits on one line; if a translation or zoom doesn't fit, it wraps and the button grows taller. Never `white-space: nowrap` on a button.
- An icon before the label only when it adds meaning; `--space-8` between them.
- **Natural width.** A button is as wide as its label. Full width only in a narrow single column where it is the last thing in the flow: the sign-in column, the bottom bar of a setup step on a phone, stacked buttons in a dialog or an action sheet.
- Space between buttons: `--gap-control`. Around borderless ones: `--gap-borderless`, or edge to edge inside a bar where each hit area is `--bar-item-height`.
- **Hit area:** never smaller than `--hit-min`. A control that looks smaller (a `--control-height-sm` button, a segment, a chip's `x`) gets an invisible extension: `position: relative` and `::after { content: ""; position: absolute; inset: min(0px, (100% - var(--hit-min)) / 2); }`. Extensions of neighbours never overlap: keep `--gap-control` between small controls. A text or plain button is at least `--hit-min` tall.

### Switch

- For a setting that is on or off and applies at once. `--switch-width` × `--switch-height`. Off: track `--color-control-track`. On: track `--color-accent`, knob at the trailing end. In a row, trailing; the whole row is its label and hit area.
- **Knob:** white (`--color-on-accent`) in both themes and both states, with `--shadow-control-thumb`. Never `--color-control-thumb`: that token is for segmented controls, and in dark it disappears on the accent.
- A real `<input type="checkbox" role="switch">`. A value that is sent later with a form is a checkbox instead.

### Segmented control

- One of a few short options that change the view or a value at once: two to five standalone (above content, in a toolbar); two or three in a row or a form, where it sits beside a label and must fit at 320px. Text or icons, never both; segments of equal width; not for navigation between sections.
- Track `--color-control-track`, padding `--space-2`; the selected segment is a thumb in `--color-control-thumb` with `--shadow-control-thumb` and the emphasized weight. Labels `--text-callout`, `--color-label`. Height `--control-height-sm`.
- Radio inputs in a `<fieldset>` with a `<legend>` (visually hidden if a label sits beside it); arrow keys move the selection.

### Checkbox and radio

- The native controls with `accent-color: var(--color-accent)`, sized `--icon-size`, label on the trailing side and inside the hit area. Radios for one of two to five options that each need a line of text; from six, a menu or `<select>`.

### Search field

- Height `--control-height` (`--control-height-sm` in a toolbar), `--radius-control`, fill `--color-fill-tertiary`, **no border**. `magnifying-glass` leading in `--color-label-secondary`, text `--text-body` at `--text-field-size`. Not the bordered field of a form.
- The placeholder names the scope ("Search sites"), in `--color-label-secondary`. A clear button (`x`, accessible name "Clear search") appears once there is text. Esc clears, then blurs.
- It filters as people type; no search button. A `<search>` wrapper around `<input type="search" enterkeyhint="search">` with an accessible name.

### Chip

- A small capsule for an active filter or a tag: `--control-height-sm`, `--color-fill-tertiary`, `--text-subheadline`, `--radius-control`, padding `--space-12`. A removable chip ends in an `x` button with its own accessible name ("Remove filter: Open").
- A chip shows a filter that is on. To choose a filter, use a menu button that shows its value ([tables-and-dashboards.md](../patterns/tables-and-dashboards.md#toolbar)).
- A chip is not a status. Status in a table or a list is a dot and a word ([tables-and-dashboards.md](../patterns/tables-and-dashboards.md#columns)).

## Web translation

```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-8);
  min-height: var(--control-height); padding-inline: var(--space-20);
  border: 0; border-radius: var(--radius-control); background: none; color: var(--color-label);
  font: var(--text-body); font-weight: var(--text-body-weight-emphasized); letter-spacing: var(--text-body-tracking);
  text-decoration: none; transition: background-color var(--duration-short) var(--ease-out);
}
.btn-primary { background: var(--color-accent); color: var(--color-on-accent); }
.btn-primary:hover { background: var(--color-accent-hover); }
.btn-primary:active { background: var(--color-accent-pressed); }
.btn-grey { background-color: var(--color-fill-secondary); }
.btn-tinted { background-color: var(--color-accent-tint); color: var(--color-accent-text); }
.btn-destructive { background-color: var(--color-bg-secondary); color: var(--color-red-text); }
.btn-outlined { box-shadow: inset 0 0 0 1px var(--color-border-control); }
.btn-text, .btn-plain { min-height: var(--hit-min); padding-inline: var(--space-12); }
.btn-text { color: var(--color-accent-text); }
.btn-text:hover { text-decoration: underline; text-underline-offset: var(--space-4); }
:is(.btn-grey, .btn-tinted, .btn-destructive, .btn-outlined, .btn-plain):hover { background-image: linear-gradient(var(--color-fill-hover) 0 0); }
/* the layer surface: one step up from what the button sits on */
:is(.on-grouped, .card, dialog, [popover]) :is(.btn-grey, .btn-destructive) { background-color: var(--color-bg-tertiary); }
.sheet-grouped :is(.btn-grey, .btn-destructive) { background-color: var(--color-bg-elevated-grouped-item); }
.btn:disabled, .btn[aria-disabled="true"]:not(.is-working) { background: var(--color-fill-tertiary); color: var(--color-label-tertiary); }
.btn-sm { position: relative; min-height: var(--control-height-sm); padding-inline: var(--space-12); }
.btn-sm::after { content: ""; position: absolute; inset: min(0px, (100% - var(--hit-min)) / 2); }
```

- `<button>` for actions, `<a>` for navigation, even when both look like buttons.
- A grey button beside a destructive one on the page takes `--color-bg-secondary` too, so the pair matches.
- The live examples build the switch, the segmented control and the icon button from the tokens: [`examples/foundations/index.html`](../examples/foundations/index.html).
- Tailwind: `bg-accent text-on-accent`, `bg-fill-secondary text-label`, `rounded-control`, `min-h-control`, `h-control-sm`.

## Don't

- Don't put two primary buttons on one screen, or make the secondary action bigger or smaller to rank it.
- Don't fill a destructive button with red, and don't put white text on any palette colour.
- Don't use an accent-coloured text link as a screen's main action.
- Don't stretch buttons to the full width of a wide column, or give icon buttons circles or tinted squares in a bar.
- Don't invent new button styles (gradient, glowing, outlined in the accent). The eight above cover every case.
- Don't dim a control with opacity alone to disable it; use the disabled colours.
- Don't put `aria-busy` on a button, or disable the field that has focus while a form is sending.

## Related

[color.md](color.md) (accent, destructive) · [dark-mode.md](dark-mode.md) (the layers) · [radii.md](radii.md) · [layout-and-spacing.md](layout-and-spacing.md) (control sizes) · [icons.md](icons.md) · [accessibility.md](accessibility.md) (hit areas, focus) · patterns: [forms](../patterns/forms.md), [dialogs-and-sheets](../patterns/dialogs-and-sheets.md), [settings](../patterns/settings.md) · HIG digest: [buttons](../research/hig-digest/buttons.md), [toggles](../research/hig-digest/toggles.md), [segmented-controls](../research/hig-digest/segmented-controls.md), [search-fields](../research/hig-digest/search-fields.md)
