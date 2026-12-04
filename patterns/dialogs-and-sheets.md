# Dialogs and sheets

## When

Anything that appears above the screen: a dialog that asks for a decision, a sheet that holds a short task, a popover with a few related controls, a menu of actions. Each one covers what the person was doing, so the first question is always whether it can stay inline.

| The need | Use |
|---|---|
| A setting or value that can change in place | Inline: a switch, a field, a segmented control. No surface at all |
| A common action that can be undone (delete a note, archive a mail) | Do it at once and offer undo ([states.md](states.md)). No dialog |
| Three or more actions on one thing, or one value out of many | **Menu** |
| A few related controls or details about one item (view options, an event, a filter) | **Popover**, not modal |
| A short task with input that belongs to this screen and ends with Cancel or Done (rename, invite, new item) | **Sheet**, modal |
| An action that can't be undone, or a problem that needs a decision before anything else can happen | **Dialog**, modal |
| A long form, several steps with branches, or something people link to | A page of its own ([navigation.md](navigation.md)) |

Not for status, success messages or errors that can sit next to their cause ([states.md](states.md)), and never on launch (the one exception is the "What's new" sheet, [onboarding.md](onboarding.md#whats-new)).

## Anatomy

```
Desktop (≥ 700px)
 Dialog                   Sheet                            Menu           Popover
┌────────────────────┐   ┌──────────────────────────────┐   [ ⋯ ]          [ View ▾ ]
│ Delete “Moorland”? │   │ Cancel      Title     [Save] │  ┌───────────┐  ┌──────────────┐
│ What is lost, in   │   ├──────────────────────────────┤  │ Rename…   │  │ Sort by      │
│ one or two lines.  │   │ Fields (forms.md)            │  │ Move to…  │  │ [Date][Name] │
│                    │   │                              │  │───────────│  │ Show photos ◉│
│  [Cancel] [Delete] │   │ (scrolls inside)             │  │ Delete    │  └──────────────┘
└────────────────────┘   └──────────────────────────────┘  └───────────┘
 centred over a scrim     centred over a scrim              anchored, no scrim

Phone (< 700px)
 Sheet                    Action sheet             Dialog
┌────────────────────┐   ┌────────────────────┐   ┌────────────────────┐
│ (screen, dimmed)   │   │ (screen, dimmed)   │   │ ┌────────────────┐ │
│╭──────────────────╮│   │╭──────────────────╮│   │ │ Title          │ │
││Cancel Title [Add]││   ││ Discard changes  ││   │ │ Message.       │ │
││ Fields           ││   ││                  ││   │ │[Cancel][Delete]│ │
││ (scrolls inside) ││   ││ Keep editing     ││   │ └────────────────┘ │
│╰──────────────────╯│   │╰──────────────────╯│   │                    │
└────────────────────┘   └────────────────────┘   └────────────────────┘
 from the bottom edge     from the bottom edge     centred
```

## Rules

### All four surfaces

- All four follow the density of the page they open from. Surface `--color-bg-elevated`. Shadow `--shadow-overlay` for dialogs, sheets and menus, `--shadow-floating` for popovers ([materials.md](../foundations/materials.md#shadows)). Button styles: [controls.md](../foundations/controls.md).
- Groups, fields and grey buttons inside sit on `--color-bg-tertiary` in both themes (in dark, `--color-bg-secondary` is darker than the surface and reads as a hole).
- **A sheet whose body is grouped rows** is the exception: its surface, bar included, is `--color-bg-elevated-grouped` and its cards are `--color-bg-elevated-grouped-item`. Light: a grey sheet with white cells, as on iOS. Dark: the same ladder steps.
- Modal surfaces (dialog, sheet, action sheet) dim the screen with `--color-scrim`; the page behind is inert and doesn't scroll. Popovers and menus have no scrim. A dialog above a sheet adds no second scrim: its `::backdrop` is transparent.
- **One at a time.** Never a sheet from a sheet or a popover from a popover. A dialog may open above a sheet; a menu or popover may open inside a sheet. Nothing opens above a dialog.
- A control that opens a sheet or dialog before it acts ends its label with an ellipsis: "Rename…", "Export…" (the character `…`, not three dots).
- Focus moves into the surface when it opens and returns to the control that opened it when it closes. Esc closes: in a dialog or sheet it means Cancel, so a dialog with no way out ("Your session ended.") ignores it; a popover or menu just closes and keeps what was changed in it.
- The trigger of a popover or menu keeps its pressed look (`--color-fill-selected`) and `aria-expanded="true"` while its surface is open.

### Dialog

- **Interrupt rarely.** A dialog is for an action that can't be undone and isn't routine (delete an account, remove 214 notes for everyone), or for a problem that blocks everything (the session ended). If undo is possible, undo beats asking: nobody reads the tenth "Are you sure?". Never two dialogs in a row, and never a dialog to say that something worked.
- **Title:** what is about to happen, naming the thing: "Delete “Moorland 2026”?". Two lines at most; a name too long for that moves to the message ("Delete this site?"). Never "Are you sure?", "Warning" or "Error".
- **Message:** only what the title doesn't say: what is lost, for whom, and whether it can be undone. One or two sentences. Longer than three lines means it isn't a dialog; use a sheet.
- **Buttons:** one to three, each a verb that names the result, one or two words, sentence case: "Delete notebook", "Discard changes". The way out is "Cancel", or "Keep editing" when the dialog is itself about cancelling or discarding. No "Yes" and "No"; "OK" only when there is nothing to decide.
- **Order:** in a row the most likely button is trailing and the way out sits before it; a third choice leads. Two buttons share the row equally (`flex: 1`, side padding `--space-12`). When a label doesn't fit on one line, or there are three, they stack full width: the most likely on top, the way out at the bottom. Stacking is fine on desktop too.
- **Default:** the most likely button is the accent button, has focus when the dialog opens and answers Enter. **A destructive button is never the default and never accent-filled:** it is the destructive style on `--color-bg-tertiary`, the dialog then has no accent button, and focus starts on the way out, a grey button on `--color-bg-tertiary`. This is stricter than Apple, which styles the confirming button normally when it repeats what the person just chose: on the web an irreversible action never answers Enter.
- A click on the scrim does nothing: the person has to choose.
- Size: width `min(100% - 2 * var(--space-24), var(--width-dialog))`, padding `--pad-panel`, radius `--radius-sheet`. Title `--text-headline`, message `--text-subheadline`, both `--color-label`, start-aligned. `--space-8` between title and message, `--space-20` above the buttons, `--gap-control` between them. Buttons `--control-height`, `--radius-control`.
- No icon, no close button, no header bar. A text field only when the answer needs it (a password to confirm).

### Sheet

- For one self-contained task. The person finishes or cancels and is back exactly where they were: same scroll position, same selection.
- **Bar** (`--bar-height`, stays put while the body scrolls): **Cancel leading**, the task's name centred (`--text-headline`, two or three words: "New notebook"), **the confirming action trailing**. Name the result when you can ("Save", "Add", "Send"); "Done" otherwise.
- The confirming action is the sheet's one accent: a primary button at `--control-height-sm`. Cancel is a plain button.
- **When it is disabled:** in a sheet with one to three inputs (fields, selects, steppers and switches all count), until the input is valid and differs from what was there. A sheet with more fields keeps it enabled and shows the errors on press, as a page form does ([forms.md](forms.md#buttons-and-submitting)). Disabled means `aria-disabled="true"` with the disabled colours, so the button stays reachable; pressing it moves focus to the field that still needs input.
- Enter in a single-line field confirms when the action is enabled; when it isn't, Enter does what a press on it does (focus moves to the field that needs input). Esc and a click on the scrim mean Cancel.
- **Unsaved input:** Cancel with nothing typed closes at once. With changes it asks first: "Discard changes?" with "Discard changes" (destructive) and "Keep editing" (focused). Never close a sheet and lose input silently.
- Cards in the body keep `--radius-group`: the sheet is a surface they sit on, as on a page ([radii.md](../foundations/radii.md#nested-shapes-are-concentric)).
- A sheet with nothing to save (details, a preview) has one button: Done trailing, as a plain button (nothing is saved, so no accent), or the `x` close button that [settings.md](settings.md) uses. One form per app.
- **Several steps:** stay in the same sheet. From the second step Back replaces Cancel and never closes the sheet; the trailing action reads "Next", then the final verb. Never Cancel, Back and Done together. More than three steps is a page.
- Desktop: centred, width `min(100% - 2 * var(--gutter), var(--width-sheet))` (up to `--width-content-narrow` for a two-column body), `max-height: calc(100dvh - 2 * var(--space-48))`, as tall as its content, radius `--radius-sheet`, body padding `--pad-panel`. What goes in the body: [forms.md](forms.md).
- A modal task is a centred sheet, not a drawer from the side. A panel that stays open beside the content is an inspector (`--inspector-width`): part of the screen, not modal.

### Popover

- Not modal: it floats next to its trigger, the page stays live, and a click outside or Esc closes it. Closing **keeps** every change; controls inside apply at once, as in settings. Add Cancel and Done only if the content really is a draft, and then consider a sheet.
- Small: a handful of rows, between 15rem and `--width-popover` wide, never taller than half the window. More than that is a sheet.
- Opaque `--color-bg-elevated`, `--radius-popover`, `--shadow-floating`, padding `--pad-group`. Glass (`--material-menu`) only when the popover is as small as a menu and holds primary text only.
- No arrow. It opens `--space-8` from the trigger, aligned to the trigger's leading or trailing edge, and flips to stay on screen. It never covers its trigger.

### Menus

- **Pull-down** (from a button such as More `dots-three`, Add `plus`, Sort): actions that belong to that button. Needs at least three items; one or two are separate buttons. Don't hide a screen's main action in a menu.
- **Choose-one** (the trailing value + `caret-up-down` of a settings row): a flat list of options with a `check` before the current one. A native `<select>` is fine and often best on phones.
- **Context menu** (right-click on a row, desktop tools only): the same items as that row's More menu. It is a shortcut, never the only way; touch and keyboard users get the More button.
- **Order:** most used first, at most three groups separated by a 1px `--color-separator` line with `--space-4` above and below. The destructive item is last, alone in its group, in `--color-red-text`. A destructive item that can't be undone still opens its dialog, so its label ends in "…".
- **Labels:** verbs, sentence case, no articles ("Move to…", "Duplicate"). Items that can't apply are dimmed (`--color-label-tertiary`, `aria-disabled`) in a pull-down and left out of a context menu.
- **Icons:** all items of a group or none, `regular`, `--icon-size`, leading. A group with checks keeps its leading column for the `check` and has no icons. Shortcut hints trail, in pull-down menus only.
- Rows `--row-height-menu`, padding `--pad-row-x`, text `--text-body` in `--color-label`. Menu padding `--space-4`, radius `--radius-menu`, width between 12.5rem and 20rem; labels wrap.
- **Surface:** `--material-menu` glass with `--material-menu-backdrop` when every label is `--color-label`. A menu with a red item or shortcut hints is opaque `--color-bg-elevated`, where those colours are verified ([materials.md](../foundations/materials.md#text-on-glass)).
- The active row (pointer or arrow keys, one highlight for both) is `--color-fill-selected` in a glass menu and `--color-bg-tertiary` in an opaque one, where red text keeps 4.5:1. Its radius is `max(calc(var(--radius-menu) - var(--space-4)), var(--radius-min))`. Keyboard focus adds the focus ring, drawn inside the row (`outline-offset: calc(-1 * var(--focus-ring-width))`).
- Position: under the trigger with a `--space-4` gap, aligned to its leading edge (trailing edge for a trigger at the trailing end of a bar); a context menu opens at the pointer. Flip to stay on screen.
- Keyboard: opening with Enter, Space or Down moves focus to the first item (with Up, to the last); opening with the pointer focuses the menu itself, not an item. Up and Down move, Home and End jump, letters jump to a matching item, Enter or Space chooses, Esc closes and returns focus to the trigger, Tab closes.
- Submenus: one level, about five items, desktop only. Prefer a second menu or a sheet.

### Motion

- Sheet: fades in and rises `--space-16` on desktop, slides up from the bottom edge on phones; `--duration-xlong` `--ease-emphasized` in, `--duration-medium` `--ease-in` out. The scrim fades in `--duration-medium`.
- Dialog, popover, menu: fade in over `--duration-medium` `--ease-out`, with a `--space-4` move away from the trigger at most. A menu closes at once when an item is chosen.
- Multiply every distance by `--motion-scale`, so reduced motion leaves a fade. No scale-up from the trigger, no bounce.

## Narrow screens

- **Sheet:** attached to the bottom edge, full width, top corners `--radius-sheet`, bottom corners square, bottom padding `env(safe-area-inset-bottom)`. As tall as its content up to `calc(100dvh - var(--space-40))`, so a strip of the screen stays visible above it; a sheet with a text field takes that full height from the start, so the keyboard doesn't make it jump. The body scrolls inside (`overscroll-behavior: contain`).
- No drag handle unless the sheet really drags, and dragging is never the only way to close: the bar keeps its buttons.
- **Popover:** becomes a bottom sheet sized to its content (a hint stays anchored: [onboarding.md](onboarding.md#teaching-in-place)), with the popover's name centred in the bar and Done trailing as a plain button. Changes still apply at once; Done or a tap on the scrim only closes. It is the same `[popover]` element restyled, with `::backdrop` in `--color-scrim`; the page behind is dimmed but not inert.
- **Dialog:** stays a centred card with the same button rule. A confirmation that needs a message is a dialog at every width.
- **Action sheet:** a confirmation the person caused (they tapped Delete, or cancelled a sheet with changes), when a one-line title says everything, comes from the bottom edge instead, with the phone sheet's surface and shape and padding `--pad-panel`: the optional title (`--text-footnote`, `--color-label-secondary`), then full-width buttons at `--control-height-lg`, `--space-8` apart: the destructive one first, other choices in the grey style, the way out last after a further `--space-8`. A message the app raises on its own stays a centred dialog.
- **Menus** stay anchored menus; rows are 44px on touch through the tokens. No submenus.
- Below 700px the browser's Back closes an open sheet: add a history entry when it opens, and pop it when Cancel or the confirming action closes the sheet. Back with unsaved input shows the discard choice and puts the entry back. It must never leave the page and lose the input.
- At 320px and at 200% zoom nothing is cut: the bar title wraps or moves into the body as `--text-title-3`, the dialog scrolls inside `max-height: calc(100dvh - 2 * var(--space-16))`.

## States

- **Working:** after the confirming action the sheet stays open and the button works as in [controls.md](../foundations/controls.md#disabled-and-working) (in the bar: the spinner in place of the label); Cancel still works if the request can be cancelled. Close on success, without a success message.
- **Failed:** the sheet stays open with the input intact and says what happened and what to do at the top of the body, as the form error of [forms.md](forms.md#validation-and-errors) (`role="alert"`). Never a dialog on top of the sheet to report it.
- **Invalid:** errors show at their fields ([forms.md](forms.md#validation-and-errors)); the confirming action follows the rule above.
- **Long content:** the body scrolls, the bar stays, and a `--color-separator` line appears under the bar once content is beneath it. Dialog titles wrap; nothing truncates.
- **Nothing to offer:** a menu whose items are all unavailable still opens, with the items dimmed. An empty popover doesn't open; disable its trigger and say why near it.

## Web translation

```html
<button type="button" aria-haspopup="dialog" data-opens="rename">Rename…</button>
<dialog class="sheet" id="rename" aria-labelledby="rename-title">
  <form method="dialog">
    <header class="bar">
      <button type="button" class="btn btn-plain" data-action="cancel">Cancel</button>
      <h2 id="rename-title">Rename notebook</h2>
      <button type="submit" value="save" class="btn btn-primary btn-sm" aria-disabled="true">Save</button>
    </header>
    <div class="sheet-body"><label for="nb">Name</label> <input id="nb" name="name" required autofocus></div>
  </form>
</dialog>
<dialog class="dialog" id="confirm-delete" role="alertdialog" aria-labelledby="cd-title" aria-describedby="cd-msg">
  <h2 id="cd-title">Delete “Moorland 2026”?</h2>
  <p id="cd-msg">The notebook and its 214 notes are deleted for everyone it is shared with. This can't be undone.</p>
  <form method="dialog" class="dialog-actions">
    <button value="cancel" class="btn btn-grey" autofocus>Cancel</button>
    <button value="delete" class="btn btn-destructive">Delete notebook</button>
  </form>
</dialog>
<button type="button" id="more" class="icon-btn" popovertarget="note-menu" aria-haspopup="menu" aria-expanded="false" aria-label="More"><i class="ph ph-dots-three" aria-hidden="true"></i></button>
<div class="menu" id="note-menu" popover role="menu" aria-labelledby="more">
  <button role="menuitem" tabindex="-1">Rename…</button>
  <button role="menuitem" tabindex="-1">Move to…</button>
  <hr>
  <button role="menuitem" tabindex="-1" class="destructive">Delete</button>
</div>
```

```css
dialog { border: 0; padding: 0; color: var(--color-label); background: var(--color-bg-elevated); border-radius: var(--radius-sheet); box-shadow: var(--shadow-overlay); }
dialog::backdrop { background: var(--color-scrim); }
.over-sheet::backdrop { background: none; }   /* a dialog opened above a sheet: one scrim */
.dialog-actions { display: flex; gap: var(--gap-control); } .dialog-actions .btn { flex: 1; padding-inline: var(--space-12); }
.dialog { width: min(100% - 2 * var(--space-24), var(--width-dialog)); padding: var(--pad-panel); max-height: calc(100dvh - 2 * var(--space-16)); overflow: auto; }
.sheet { width: min(100% - 2 * var(--gutter), var(--width-sheet)); max-height: calc(100dvh - 2 * var(--space-48)); }
.sheet-grouped { background: var(--color-bg-elevated-grouped); }   /* body of grouped rows; cards: --color-bg-elevated-grouped-item */
.sheet form { display: flex; flex-direction: column; max-height: inherit; }
.sheet-body { overflow: auto; overscroll-behavior: contain; padding: var(--pad-panel); }
html:has(dialog:modal) { overflow: hidden; }
@media (max-width: 699.98px) {
  .sheet, .action-sheet { width: 100%; max-width: none; margin: auto 0 0; max-height: calc(100dvh - var(--space-40)); border-radius: var(--radius-sheet) var(--radius-sheet) 0 0; padding-bottom: env(safe-area-inset-bottom); }
}
.menu { background: var(--material-menu); -webkit-backdrop-filter: var(--material-menu-backdrop); backdrop-filter: var(--material-menu-backdrop); border: 0; border-radius: var(--radius-menu); padding: var(--space-4); box-shadow: var(--shadow-overlay); min-width: 12.5rem; max-width: 20rem; }
#more { anchor-name: --more; }                    /* one anchor name per trigger */
.menu, .popover { position-anchor: --more; inset: auto; margin: 0; position-area: block-end span-inline-end;
  margin-block-start: var(--space-4); position-try-fallbacks: flip-block, flip-inline; }
```

- Open modal surfaces with `dialog.showModal()`: it traps focus, makes the page inert, handles Esc and puts the surface in the top layer. `dialog.close()` returns focus to the opener; check it, and restore it by hand if the opener was removed. Never `window.alert()` or `confirm()`, and never a `<div>` with a hand-made focus trap.
- `<form method="dialog">` closes the dialog and sets `dialog.returnValue` to the pressed button's `value`. In the destructive dialog Cancel comes first, so it is the form's default button and Enter cancels.
- In a sheet, Cancel is `type="button"`: a submit button placed before Save would become the default button, and Enter would cancel. Put `autofocus` on the first field so focus doesn't land on Cancel. On submit, if the input isn't valid, `preventDefault()` and focus the field.
- Cancel's click, the dialog's `cancel` event (Esc) and a click on the scrim all call one function: if the form is dirty, `preventDefault()` and show the discard dialog; otherwise `dialog.close('cancel')`. Detect the scrim by comparing the pointer with `dialog.getBoundingClientRect()`, not by `event.target === dialog`, which also fires on the dialog's own padding. Where `dialog.requestClose()` exists, it gives Esc and Cancel one path. A dialog with no way out prevents `cancel` and stays.
- `popover` gives menus and popovers the top layer, light dismiss and Esc. It doesn't move focus or add arrow keys: on open, focus the first `menuitem` and rove between them; use `menuitemradio` or `menuitemcheckbox` with `aria-checked` for checks; keep `aria-expanded` on the trigger in step. A popover of controls is `role="dialog"` with `aria-labelledby`; only a list of actions is `role="menu"`.
- Without the positioning lines a `[popover]` opens centred in the window. CSS anchor positioning is recent: under `@supports not (anchor-name: --a)`, place the surface with a script from the trigger's `getBoundingClientRect()`.
- Entry transitions: `@starting-style` with `transition-behavior: allow-discrete` on `display` (and on `overlay`, which only Chromium has). Elsewhere the exit isn't animated, which is fine.

Live example: [`examples/patterns/dialogs-and-sheets.html`](../examples/patterns/dialogs-and-sheets.html).

## Don't

- Don't ask "Are you sure?" for something that can be undone, and don't confirm success with a dialog.
- Don't label buttons "Yes", "No" or "OK" when a verb can name the result.
- Don't make the destructive button the default, or fill it with red or the accent.
- Don't open a sheet from a sheet, or build navigation with its own back stack inside one.
- Don't put a warning or a required decision in a popover, or essential text in a hover tooltip.
- Don't imitate a desktop window: no title bar with traffic lights, no drag-to-move chrome.
- Don't use glass for a sheet, a dialog or a tall popover.

## Related

[forms.md](forms.md) (what goes inside a sheet) · [states.md](states.md) (undo, toasts, banners, errors) · [settings.md](settings.md) · [list-detail.md](list-detail.md) (delete with undo) · [navigation.md](navigation.md) · [onboarding.md](onboarding.md) (hints, "What's new") · foundations: [controls](../foundations/controls.md), [materials](../foundations/materials.md), [radii](../foundations/radii.md), [motion](../foundations/motion.md), [dark-mode](../foundations/dark-mode.md), [color](../foundations/color.md), [accessibility](../foundations/accessibility.md) · HIG digest: [alerts](../research/hig-digest/alerts.md), [sheets-and-modality](../research/hig-digest/sheets-and-modality.md), [popovers](../research/hig-digest/popovers.md), [menus](../research/hig-digest/menus.md), [buttons](../research/hig-digest/buttons.md), [writing](../research/hig-digest/writing.md)
