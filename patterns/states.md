# Empty, loading and error states

## When

Every screen, besides its happy state: nothing to show yet, content on its way, something failed, and the moment after an action. Design these together with the screen, with real wording, not at the end.

Not here: errors on a form field ([forms.md](forms.md)), confirmation dialogs and alerts ([dialogs-and-sheets.md](dialogs-and-sheets.md)), the first-run welcome ([onboarding.md](onboarding.md)), empty tables ([tables-and-dashboards.md](tables-and-dashboards.md)).

## Anatomy

```
Empty state, in the pane that is empty        Phone: the same block in the one visible pane
┌──────────┬──────────────────────────────┐   ┌──────────────────────┐
│ Sources  │ Notes                  🔍 ✎  │   │ Notes          🔍 ✎  │
│          │                              │   │                      │
│ ▣ Moor   │             ◻                │   │          ◻           │
│ ◻ Coast  │        No notes yet          │   │     No notes yet     │
│          │  Notes you write in Moor     │   │ Notes you write in   │
│          │     show up here.            │   │ Moor show up here.   │
│          │        [ New note ]          │   │     [ New note ]     │
└──────────┴──────────────────────────────┘   └──────────────────────┘
 icon · headline · one line · one action       the sidebar and bars stay as they are

Inline error, next to what failed             Toast, at the bottom of the pane it belongs to
┌──────────────────────────────────────┐      ┌──────────────────────────────┐
│ Weekly summary                 [off] │      │  Note deleted          Undo  │
└──────────────────────────────────────┘      └──────────────────────────────┘
 ⚠ Couldn't turn this on. Check your           message · one action; phone: above the tab bar
   connection and try again.  Try again

Banner, for a condition that lasts
├──────────────────────────────────────┤
│ ⌁ Offline. Changes sync when you're  │  under the bar; pushes the content down
│   back online.                       │
├──────────────────────────────────────┤
```

## Rules

### Empty

- An empty state sits **in the pane, group or card that is empty**, centred there. The navigation, the bars and the other panes stay. Never replace the whole page, and never hide or disable the sidebar item or tab that leads to an empty section.
- Parts, top to bottom: one icon (about twice `--icon-size-lg`, `--color-label-tertiary`, `regular`; a one-off size), a headline (`--text-headline`), one line (`--text-subheadline`, `--color-label-secondary`, at most about 30ch wide, two lines), and at most one action. Gaps: `--space-4` between text lines, `--space-8` under the icon, `--space-12` above the button. Padding `--space-48` above and below and `--space-24` at the sides; `--space-24` all round inside a group card.
- The icon is the one the section already uses in the sidebar or tab bar, or the object that is missing (`note`, `tray`, `magnifying-glass`). No illustration, mascot or duotone scene unless the project has its own artwork. In a small group (a settings card) drop the icon before you shrink it.
- The four kinds are worded differently and offer different actions:

| Kind | Headline | Line | Action |
|---|---|---|---|
| First use (a collection that never had items) | What is missing: "No notes yet" | What will appear here and how: "Notes you write in Moorland 2026 show up here." | The action that creates the first item ("New note"), as the screen's one accent button |
| No results (search, filter) | Echo the query: "No results for 'kestrl'" | A way out: "Check the spelling, or search all notebooks." | "Clear search" or "Clear filters", a grey button ([controls.md](../foundations/controls.md#button-styles)) |
| Done or cleared (nothing due, or the last item was removed) | The fact: "No tasks due", "No notes left" | Optional; when the next ones arrive | None. No confetti, no praise |
| No access (a pane or page the person tried to open) | "You can't open this notebook" | Who can change that: "Ask Elif Kaya, its owner, to share it." | "Request access" as a grey button if the product has it; otherwise none |

- Empty states are temporary. Don't put instructions or information there that people will need after the first item exists.
- Render an empty state only when loading has finished and the answer is "nothing". Never flash it before the data arrives.
- A detail pane with nothing selected is quieter still: one centred line, no icon, no action ([list-detail.md](list-detail.md#states)).

### Loading

- **Under about 300ms, show nothing.** Start the indicator after 300ms; once shown, keep it at least 300ms so it doesn't flicker.
- **Keep the layout.** Bars, navigation, titles and labels render at once; values and rows appear as they arrive. Never a blank page, and never a spinner that covers the page or blocks parts that already work.
- Pick the indicator by what you know:

| Situation | Indicator |
|---|---|
| Refresh or sync of content already on screen | A thin line (`--space-2` high, `--color-accent`) along the bottom edge of the pane's bar; on a glass bar it runs on a track of `--material-bar-solid`. The content stays |
| First load of a list or page, shape known | Placeholder rows at the real row height: grey blocks (`--color-fill-tertiary`, `--radius-xs`) where title and preview will be, at most one screenful. Static: no shimmer, no pulse |
| A small region or a control (a value, a button, a search field) | A spinner (`--icon-size`, or `--icon-size-sm` inside a control), `--color-label-secondary`, no label |
| A task with a known size (upload, export, import) | A determinate bar (`--space-4` high, capsule, track `--color-fill`, fill `--color-accent`) with a precise line: "Uploading 3 of 12 photos" |

- A long task's progress lives next to what it acts on: in the pane or group that started it, never in a full-page overlay.
- A button whose action takes time shows it in place, with a spinner and its label as a verb in progress ("Exporting…"); the rest of the screen stays usable. The one rule for a working button: [controls.md](../foundations/controls.md#button-styles).
- **Optimistic by default.** Switches, renames, moves and deletes apply at once; if the server refuses, put the old value back and say why next to it ([settings.md](settings.md#states)).
- One indicator per region, always in the same place. Don't swap a spinner for a bar mid-task; an indeterminate bar may become determinate.
- Progress is honest and even. Say what is happening ("Importing 240 notes"), never just "Loading…". Give a time only if you can keep it.
- Anything over about 10 seconds: let people leave and keep working, offer Cancel when stopping is safe, and report the result with a toast if they are elsewhere when it finishes.

### Error

- Say **what failed, what still works, and what to do**, in that order, in the place where it failed. "Notes didn't load. Other notebooks still work." Then the action.
- **Scope decides the form:**
  - *One control or row:* put the control back and add a line under it or in the group footer: `warning-circle` + text in `--color-red-text`, `--text-footnote`, with "Try again" where retrying can help.
  - *One pane or card:* the empty-state anatomy in that pane, with an icon that names the cause (`cloud-slash`, `wifi-slash`, `warning-circle`), neutral label colours, and "Try again" as a grey button. The other panes keep working.
  - *The whole page* (not found, server down): the same block in the content area, headline in `--text-title-2`. Keep the app's navigation so people can leave; signed out, keep the wordmark and one link home. The line says what happened ("This note may have been deleted."); one grey button names where to go ("Go to all notes"). A page the person may not open uses the no-access state above.
- **Keep what you have.** If a refresh fails, the content on screen stays, with a quiet line in the bar or above the list ("Updated 14:02. Couldn't refresh.", `--text-footnote`, `--color-label-secondary`) and "Try again" as a text button (`--text-footnote`, emphasized weight, hit area `--hit-min`). Never replace good content with an error.
- Red is for errors people must act on, orange (`--color-orange-text`, `warning`) for warnings. Always icon plus text, never colour alone, never a red-filled box, and never red text on the translucent `--color-fill` surfaces ([color.md](../foundations/color.md#meaningful-colours)).
- "Try again" repeats the exact request. After a second failure change the message: say it is still failing and put another way out as a link inside the line (work offline, a status page). The block keeps its one button. Don't loop the same sentence.
- A reference code may follow the message in `--text-footnote` for support ("Reference K-4821"). It is never the message.
- Never an alert at launch, and no dialog for something people can't act on.

### Feedback after an action

- **Success is silent.** The screen already shows the result: the row moved, the switch is on, the name changed. No "Saved" toast, no check-mark animation.
- Confirm only significant, finished tasks (a payment, a submitted report, an export), in place: the screen becomes the result, with what happens next.
- **Undo instead of asking.** Common destructive actions (delete a note, archive, remove a tag) happen at once and offer Undo; a confirmation dialog is for rare ones that can't be undone.
- A **toast** is for two cases only: an action that can be undone ("Note deleted · Undo"), and something that finished or failed away from where the person is now ("Export ready · Download"). Not for validation, not for anything visible on screen, never the only copy of information.
  - Surface `--color-bg-elevated`, `--radius-lg`, `--shadow-floating`, text `--text-subheadline` in `--color-label`, the action as a text button in `--color-accent-text` with a `--hit-min` hit area. One short line, at most one action.
  - Desktop: at the bottom of the pane the action happened in, inset `--space-12`; for app-wide events, bottom centre of the window, `--space-24` up, at most `--width-form` wide. Never over a bar.
  - It stays 8 seconds with an action, 5 without. Hover or focus pauses it; the timer restarts in full when they leave. One at a time: a new toast replaces the old one. A failure that needs a decision stays until dismissed and has a close button (`x`).
  - Undo also works with Ctrl/⌘ + Z when focus isn't in a text field. Where the product can, deleted items also wait in a "Recently deleted" place for 30 days, so the toast is never the only way back.
- A **banner** is for a condition that lasts (offline, read-only, a trial that ended): one line under the bar, on `--color-bg-secondary` (inside an elevated surface `--color-bg-tertiary`) with a 1px `--color-separator` line below, `--text-footnote`, leading icon (`wifi-slash`), at most one action. A condition of the whole app spans the content area across all panes, not the sidebar (in a split view whose bars live inside the panes, it is a row above the panes); a condition of one pane sits in that pane. It pushes content down, stays in view under the bar while the condition holds, can't be dismissed, and leaves by itself.
- Status that people only glance at (last sync, counts) lives in the interface near its subject, such as a sidebar footer, not in a toast.

### Copy

- Use the product's own nouns: "No surveys this week", not "No items found".
- Sentence case. Headlines are fragments without a period; lines are sentences with one. Buttons are a verb and its object ("Try again", "Clear search", "New note").
- No exclamation marks, no "Oops", "Uh-oh" or "Whoops", no "we", no jokes about the failure, no blame ("You entered…"). State the problem: "Notes didn't load."
- Say what to do, not only what is wrong. If nothing can be done, say when it resolves itself.
- No raw technical text: no status codes, exception names or "undefined".

## Narrow screens

- The empty or error block sits in the one visible pane, centred between the bar and the bottom. Text wraps at 320px; the button keeps its natural size.
- Toasts sit at the bottom, `--space-12` from the sides, above the tab bar and `env(safe-area-inset-bottom)`; with no tab bar, `--space-24` plus the safe area above the bottom edge. They never cover the tab bar or a bottom action.
- A banner wraps to two lines before it truncates; its action moves under the text when it doesn't fit.
- Don't build pull-to-refresh; the browser has it. Refresh on focus and on reconnect.
- On touch there is no hover to pause a toast: one with Undo stays 8 seconds, and longer if the person has not touched the screen since it appeared; it leaves on their next tap elsewhere after the 8 seconds.

## States

- **Loading that fails:** the error takes the indicator's place, in the same spot. No spinner runs forever: after about 10 seconds without an answer, add a line and a way out ("Still syncing 240 notes. Keep waiting, or try again.").
- **Empty while offline or after a failed load:** you don't know that it is empty. Show the error or the cached content, never "No notes yet".
- **Empty with a filter on:** that is "no results", with "Clear filters", not the first-use state.
- **The last item was deleted:** the done-or-cleared state appears ("No notes left", no action), and the Undo toast stays available. First use is only for a collection that never had items.
- **Many failures at once** (ten uploads): one summary ("3 of 12 photos didn't upload") with one "Try again", not a stack of toasts.
- **Long text:** German or Turkish runs longer. Headlines wrap to two lines, toast text to two; buttons wrap rather than clip. Details nobody needs at first go behind "Show details".
- **Placeholder rows:** when content arrives, replace them without moving what is already on screen.

## Web translation

```html
<section class="pane" aria-labelledby="list-title" aria-busy="true">   <!-- aria-busy while loading -->
  <header class="bar"><h2 id="list-title">Notes</h2>
    <div class="bar-progress" role="progressbar" aria-label="Syncing notes"></div>   <!-- no aria-valuenow: indeterminate -->
  </header>

  <div class="state">                                   <!-- empty; an error uses the same block -->
    <i class="ph ph-note" aria-hidden="true"></i>
    <h3>No notes yet</h3>
    <p>Notes you write in Moorland 2026 show up here.</p>
    <button class="btn btn-primary" type="button">New note</button>
  </div>
</section>

<p class="inline-error" id="summary-error"><i class="ph ph-warning-circle" aria-hidden="true"></i>
  Couldn't turn this on. Check your connection and try again.</p>     <!-- the control: aria-describedby="summary-error" -->

<progress value="3" max="12" aria-labelledby="up"></progress> <p id="up">Uploading 3 of 12 photos</p>

<div class="toast" hidden><span>Note deleted</span><button type="button">Undo</button></div>
<p class="visually-hidden" role="status"></p>           <!-- in the page from the start; set its text to announce -->
```

```css
.state { display: grid; justify-items: center; text-align: center; gap: var(--space-4); padding: var(--space-48) var(--space-24); }
.state > i { font-size: calc(var(--icon-size-lg) * 2); color: var(--color-label-tertiary); margin-bottom: var(--space-8); }
.state > .btn { margin-top: var(--space-12); }
.spinner { inline-size: var(--icon-size); block-size: var(--icon-size); border-radius: var(--radius-full);
  border: var(--space-2) solid var(--color-fill); border-block-start-color: var(--color-label-secondary);
  animation: spin var(--duration-spin) linear infinite; }
.bar { position: relative; }
.bar-progress { position: absolute; inset: auto 0 0; block-size: var(--space-2); overflow: hidden; background: var(--material-bar-solid); }
.bar-progress::before { content: ""; position: absolute; inset-block: 0; inline-size: 40%; background: var(--color-accent);
  animation: sweep calc(var(--duration-spin) * 2) linear infinite; }
@keyframes spin { to { transform: rotate(1turn); } }
@keyframes sweep { from { translate: -100% 0; } to { translate: 250% 0; } }
@keyframes pulse { 50% { opacity: 0.4; } }
@media (prefers-reduced-motion: reduce) {
  .spinner, .bar-progress::before { animation: pulse calc(var(--duration-spin) * 2) var(--ease-in-out) infinite; }
  .bar-progress::before { inline-size: 100%; }             /* no sweep: the full line fades */
}
```

- Live regions must exist before their text changes. `role="status"` (polite) for results, counts, toasts and finished loads ("12 notes found", "Note deleted"); `role="alert"` only for a failure that needs action now. Don't move focus to a toast.
- An inline error that appears after an action isn't read by itself: `aria-describedby` speaks only when the control gets focus. Also write the message into the page's `role="status"` region when it appears.
- Give a spinner that stands alone `role="progressbar"` and an accessible name; a spinner inside a labelled button is `aria-hidden="true"`. Placeholder rows are `aria-hidden="true"`; the region carries `aria-busy`.
- Determinate: the native `<progress value max>` with `appearance: none`, styled through `::-webkit-progress-bar`, `::-webkit-progress-value` and `::-moz-progress-bar`. Indeterminate: the `div` above, not `<progress>`: browsers draw the native indeterminate bar themselves, and it can't be made a 2px line or follow reduced motion. The spinner and this line are the only loops ([motion.md](../foundations/motion.md)).

Live example: [`examples/patterns/states.html`](../examples/patterns/states.html) (every state above, by `?state=`). An empty group: [`examples/foundations/index.html`](../examples/foundations/index.html); an empty list, no results, nothing selected and an Undo toast: [`examples/patterns/list-detail.html`](../examples/patterns/list-detail.html).

## Don't

- Don't leave an area blank, and don't show an empty state while the data is still loading.
- Don't cover the page with a spinner, a skeleton shimmer or an overlay.
- Don't write "Something went wrong", "Error" or a code as the whole message.
- Don't confirm routine saves with a toast, and don't stack toasts.
- Don't put anything essential in a message that disappears by itself.
- Don't ask "Are you sure?" for something Undo can reverse.
- Don't decorate: no mascots, sad faces, confetti or stock illustrations that could sit in any product.
- Don't make a failure look empty, or an empty section look broken.
- Don't use `window.alert` or `window.confirm`.

## Related

[settings.md](settings.md#states) · [list-detail.md](list-detail.md#states) · [landing-page.md](landing-page.md#states) · [forms.md](forms.md) (field errors) · [dialogs-and-sheets.md](dialogs-and-sheets.md) (confirmations) · [onboarding.md](onboarding.md) · [tables-and-dashboards.md](tables-and-dashboards.md) · foundations: [controls](../foundations/controls.md), [color](../foundations/color.md), [motion](../foundations/motion.md), [accessibility](../foundations/accessibility.md), [icons](../foundations/icons.md) · HIG digest: [empty-states](../research/hig-digest/empty-states.md), [loading-and-progress](../research/hig-digest/loading-and-progress.md), [feedback](../research/hig-digest/feedback.md), [writing](../research/hig-digest/writing.md), [alerts](../research/hig-digest/alerts.md)
