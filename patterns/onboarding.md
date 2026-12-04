# Onboarding

## When

What a person meets between arriving and doing the first real thing: a welcome screen, a short setup flow, a permission request, a first hint, a "what's new" sheet after an update.

Most apps need none of it. Before building any of these, try to open straight on the product with good defaults or sample content. Use this pattern only when the app can't start without an answer (which notebook, which team, which units) or when a first screen with no explanation would truly leave people lost.

Not for the marketing page before sign-up ([landing-page.md](landing-page.md)) and not for sign-in and sign-up forms ([forms.md](forms.md)).

## Anatomy

```
Welcome, desktop (≥ 700px)                    Setup step, desktop
┌─────────────────────────────────────────┐   ┌─────────────────────────────────────────┐
│                                         │   │ ‹ Back        Step 2 of 3               │
│  Welcome to Kestrel      ┌───────────┐  │   │                                         │
│  One sentence: what      │           │  │   │  Which units do you record in?          │
│  you do here first.      │   image   │  │   │  One line of help.                      │
│                          │           │  │   │ ┌─────────────────────────────────────┐ │
│  ◻ Concrete point        └───────────┘  │   │ │ Metric                            ✓ │ │
│  ◻ Concrete point                       │   │ │ Imperial                            │ │
│  [ Get started ]                        │   │ └─────────────────────────────────────┘ │
│                                         │   │  You can change this in Settings.       │
└─────────────────────────────────────────┘   │  [ Continue ]                           │
                                              └─────────────────────────────────────────┘
Welcome, phone (< 700px)   Setup step, phone
┌──────────────────────┐   ┌──────────────────────┐
│ ┌──────────────────┐ │   │ ‹    Step 2 of 3     │
│ │      image       │ │   │                      │
│ └──────────────────┘ │   │ Which units do you   │
│ Welcome to Kestrel   │   │ record in?           │
│ One sentence.        │   │ ┌──────────────────┐ │
│ ◻ Concrete point     │   │ │ Metric         ✓ │ │
│ ◻ Concrete point     │   │ │ Imperial         │ │
├──────────────────────┤   │ └──────────────────┘ │
│ [    Get started   ] │   ├──────────────────────┤
└──────────────────────┘   │ [     Continue     ] │
                           └──────────────────────┘
```

Parts: a **welcome screen** (name, one sentence, up to three points, one image, one action), and **setup steps** (a bar with Back, the step count and, where it applies, Skip; one question; its choices; one primary action).

## Rules

### The best onboarding is none

- Open on the product. The first screen after arriving is the real app with sensible defaults, sample content or a first-use empty state, never a tour of it.
- Ask only what the app can't work without. Everything else gets a default now and a place in settings or in context later.
- Don't ask for what the app can detect: language, time zone, units from the locale, theme.
- No splash screen with a logo. The app's own layout appears at once and fills in ([states.md](states.md)). Returning people land where they left off.
- Onboarding never holds a rating request, a newsletter opt-in, an upgrade offer, an "invite your team" step or licence text. Terms are one `--text-footnote` line with a link under the primary action.

### Welcome screen

- Justified when the product is new to the person and its first screen needs one sentence of framing. One screen, never a carousel of slides.
- Content, in order: the product's name ("Welcome to Kestrel"), one sentence saying what the person will do first, at most three points, one primary action.
- Headline: `--text-large-title`, on a full page and in a sheet. Sentence: `--text-body`, `--color-label-secondary`, within `--width-prose`.
- Points are concrete facts about this product ("Every note is stamped with place, time and weather"), not virtues ("Fast", "Simple"). Title in `--text-headline`, one line in `--text-subheadline` `--color-label-secondary`, a leading icon (`regular`, `--icon-size-lg`, `--color-label`) only when it names the fact. No cards around points.
- **One real image**, by the image order in [`AGENTS.md`](../AGENTS.md#images): a product-specific photo or illustration, or the product's real interface. `--radius-group`, real `alt` text. No mascots, stock people, abstract shapes or gradient art.
- Layout: text leading and image trailing within `--width-content`; without an image, one centred column of `--width-content-narrow` with the text left-aligned. Background `--color-bg`.
- The action says "Get started" when setup follows and "Continue" when the app opens next. It is the only accent on the screen.

### Setup flow

- Two to four steps. With only one question, put it on the welcome screen instead of a separate step; five or more means the app asks too much.
- A step is one centred column of `--width-form`.
- **One question per step**, written as the question a person would ask ("Which units do you record in?") in `--text-title-1`, with at most one line of help in `--text-body` `--color-label-secondary`.
- Bar (`--bar-height`): Back leading (`caret-left` and "Back"), the step count centred as text ("Step 2 of 3", `--text-subheadline`, `--color-label-secondary`), Skip trailing. Back and Skip are plain buttons ([controls.md](../foundations/controls.md#button-styles)). Dots may repeat the count but never replace the text. No percentages.
- **Back** on every step after the first, and on the first when a welcome screen came before it; it keeps the answers. A setup flow is a stack at every width, so Back shows on desktop too.
- **Skip** only on a step with no preselected answer whose answer has a fallback (a typed name that falls back to "My notebook"); skipping applies the fallback and moves on. On the last step it applies the fallback and finishes, so the result is still created. A step with a preselected answer has no Skip: Continue accepts it.
- Choices are objects, not bare radio buttons:
  - **Rows** for two to six text answers: one card (`--color-bg-secondary`, `--radius-group`), rows of `--row-height` (`--row-height-2line` with a subtitle), separators inset to the text. The selected row shows a trailing `check` in `--color-accent-text`.
  - **Tiles** only when a picture or icon tells the answers apart: a grid of two or three, each `--color-bg-secondary` with `--radius-group` and `--pad-group`. The selected tile gets a 2px `--color-accent-text` ring, drawn as an inset `box-shadow` so the outline stays free for the focus ring, and a `check-circle` (`fill`, `--color-accent-text`) in its corner. Never colour alone.
- Preselect the recommended answer when there is one. With no sensible default, Continue stays enabled: pressing it without a choice shows "Choose one to continue." under the question (`warning-circle`, `--color-red-text`) and keeps focus in the group.
- A step that needs typing (a notebook name) holds one field, labelled, with focus in it ([forms.md](forms.md)).
- Primary action: "Continue" on every step; on the last step it names the result ("Create notebook"), with "Done" as the fallback. Desktop: natural width, directly under the content, aligned with the question. Enter submits the step. While the last step saves, the button works as in [controls.md](../foundations/controls.md#disabled-and-working).
- **The flow ends in the app:** on the thing just created or on its first-use empty state ([states.md](states.md)), with focus on that screen's heading. Never on a "You're all set" screen.
- Where an answer can be changed later, say so once in a `--text-footnote` line under the choices ("You can change this in Settings."). Only when it is true.
- Each step has its own URL (`/welcome/units`) and saves on Continue, so the browser's Back works and people resume where they stopped.
- Steps cross-fade (`--duration-long`, `--ease-in-out`). With full page loads that is the default cross-document view transition (`@view-transition { navigation: auto; }`); where it isn't supported, no transition is fine.

### Sign-up

- **Value before the account**, when the product allows it: let people try with local data or sample content, and ask for an account at the moment it gives them something (sync, sharing, a second device). Say what they get.
- When the app can't work without an account (teams, money, health), sign-in is the first screen. No welcome screen in front of it. Forms and validation: [forms.md](forms.md).

### Permissions

- Ask at the moment of use, after the person acts on the feature (taps "Stamp location"), never on load and never several in a row.
- Before the browser's prompt, give the reason in the app's own UI, next to the feature: one line saying what the person gets ("Kestrel adds the place to each note.") and a button that names it ("Turn on location"). "Not now" is always there and costs nothing.
- A permission belongs in setup only when the app is useless without it. Then it is its own step, with the reason as the question's help line, and still skippable.

### Teaching in place

- Prefer a first-use empty state whose one action is the first real thing ([states.md](states.md)). It teaches by doing.
- A hint is a small popover anchored to the control it explains: one or two sentences in `--text-subheadline`, `--color-bg-elevated`, `--radius-popover`, `--shadow-floating`, a close button (`x`). The surface is described in [dialogs-and-sheets.md](dialogs-and-sheets.md#popover).
- A hint stays an anchored popover at every width. It never becomes a bottom sheet on phones: that would block.
- One hint at a time, at most one per visit, each shown once. Using the control or pressing Esc dismisses it for good.
- A hint never blocks: no scrim, no focus trap, no "Next" button. No multi-step coach-mark tours.
- Teach this app. Don't explain standard controls (search, a back button, a switch).
- Sample content is marked as sample and can be removed in one action.

### What's new

- Rarely: only when an update changes something people already do. Not for every release.
- One sheet, shown once after the app has loaded and the person's content is on screen, never over a task in progress: a title ("What's new in Kestrel"), at most three points built like the welcome points, one "Continue" button. Esc and the scrim close it. Keep the same content reachable from Help or Settings.
- Its button is a primary button under the points, not in a bar: nothing is saved and there is nothing to cancel. This is the one sheet without the Cancel and Done bar.

### Register and density

- This is app UI: text styles, quiet colour, one accent. The image on the welcome screen is the only borrowing from the landing register.
- A full-page first run is comfortable density, even for a compact app (`data-density="comfortable"` on the flow): little is on screen and many people meet it on a phone. Onboarding in a sheet inside the app follows the app's density.
- A sheet that holds choice cards is a sheet of grouped rows: surface `--color-bg-elevated-grouped`, cards `--color-bg-elevated-grouped-item` ([dialogs-and-sheets.md](dialogs-and-sheets.md#all-four-surfaces)).

## Narrow screens

- Welcome: the image comes first and takes at most 40% of the height (`max-block-size: 40svh`), so the name, the sentence and the action are visible at 390×664 without scrolling. When the image is the real interface, show one enlarged crop, not a shrunken screen. No screenful of text alone.
- The primary action sits in a bottom bar and fills the column width: `position: sticky`, not `fixed`, so it never covers content at 200% zoom, with `padding-bottom: max(var(--space-16), env(safe-area-inset-bottom))`. This is the one place a full-width button is right.
- Content scrolls above the bar. Check 320px and 200% zoom: the question wraps, nothing clips.
- Below 400px Back shrinks to the icon alone, keeping its accessible name. The step count stays as text.
- Tiles become one column, or two when each label fits on one line at 320px.

## States

- **Returning after abandoning:** resume on the first unanswered step with earlier answers kept. Never show the welcome screen twice.
- **Skipped step:** the fallback applies. Offer the choice again where it matters (a settings row, an empty-state action), not at the next launch.
- **Permission denied:** the browser won't ask again, so don't repeat the button. In the feature's place, one quiet line says the permission is off and how to turn it on in the browser's site settings, and the manual route stays open ("Enter the place by hand").
- **Offline during setup:** keep the answers on the device and let steps that need no network continue. A step that needs it shows an inline error with "Try again" ([states.md](states.md)) and keeps what was typed.
- **Saving the last step fails:** stay on the step, keep the answers, and say why above the action.
- **Joining something that exists** (an invited team member): skip the questions the team already answered.
- **Long translated labels:** choice labels and buttons wrap and grow; never truncate a question or an answer.

## Web translation

```html
<main class="onboarding" data-density="comfortable">
  <header class="bar">
    <a class="btn btn-plain" href="/welcome/notebook"><i class="ph ph-caret-left" aria-hidden="true"></i>Back</a>
    <p class="step-count">Step 2 of 3</p>
    <!-- a step with a fallback and no preselection adds Skip here, in a form of its own:
         <form method="post" action="/welcome/notebook/skip"><button class="btn btn-plain">Skip</button></form> -->
  </header>
  <form id="step" class="step" action="/welcome/units" method="post">
    <fieldset>
      <legend><h1 id="step-title" tabindex="-1">Which units do you record in?</h1></legend>
      <ul class="choices">
        <li><label class="choice"><input type="radio" name="units" value="metric" checked>
          <span class="choice-title">Metric</span> <span class="choice-sub">Metres, kilometres, °C</span>
          <i class="ph ph-check" aria-hidden="true"></i></label></li>
        <li><label class="choice"><input type="radio" name="units" value="imperial">
          <span class="choice-title">Imperial</span> <span class="choice-sub">Feet, miles, °F</span>
          <i class="ph ph-check" aria-hidden="true"></i></label></li>
      </ul>
      <p class="step-note">You can change this in Settings.</p>
    </fieldset>
    <footer class="step-actions"><button class="btn btn-primary" type="submit">Continue</button></footer>
  </form>
</main>
```

```css
.onboarding { min-height: 100dvh; display: grid; grid-template-rows: auto 1fr; background: var(--color-bg); }
.step { width: min(100% - 2 * var(--gutter), var(--width-form)); margin-inline: auto; align-self: start; }
.step-actions { margin-top: var(--space-32); }                       /* desktop: directly under the content */
.choice { position: relative; }
.choice input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }   /* the row is the control; the radio still takes focus */
.choice:has(:focus-visible) { outline: var(--focus-ring-width) solid var(--color-focus-ring); outline-offset: calc(-1 * var(--focus-ring-width)); }
.choice .ph-check { color: var(--color-accent-text); visibility: hidden; }
.choice:has(:checked) .ph-check { visibility: visible; }
.tile:has(:checked) { box-shadow: inset 0 0 0 var(--space-2) var(--color-accent-text); }
@media (max-width: 699.98px) {
  .step { align-self: stretch; display: grid; grid-template-rows: 1fr auto; }
  .step-actions { position: sticky; bottom: 0; margin-top: 0; background: var(--color-bg);
    padding-block: var(--space-12) max(var(--space-16), env(safe-area-inset-bottom)); }
  .step-actions .btn-primary { width: 100%; }
}
```

- Native radios give arrow-key movement and one Tab stop for free. Keep them in the DOM; hide them visually only.
- A real `<form>` per step: Enter submits and the flow works without scripts. **Continue is the step form's first submit button.** Skip must not be its default button, or Enter would skip: give Skip a small form of its own in the bar, as in the comment above.
- On each step change, move focus to the step's field when it has one (its label is the question, so it is announced), otherwise to the `<h1>`; update the page title ("Units · Step 2 of 3 · Kestrel").
- A hint is not a dialog: `popover="manual"` (Esc and its close button handled by script), placed right after its control in the DOM, linked with `aria-describedby`; don't move focus to it. A popover is in the top layer, so it is placed against the window: position it at its control with CSS anchor positioning, and by script where that isn't supported.

Live example: [`examples/patterns/onboarding.html`](../examples/patterns/onboarding.html).

## Don't

- Don't build a carousel of feature slides, or a tour of coach marks over a dimmed screen.
- Don't ask for an account, a permission or a preference before the person has seen what it is for.
- Don't fire browser permission prompts on load.
- Don't put more than one question on a step, or make a step that only says "You're all set!".
- Don't decorate with generic illustrations, confetti or a mascot. One real image or none.
- Don't replay onboarding at the next launch because it was skipped.
- Don't hide Skip or Back to push people through.

## Related

[forms.md](forms.md) (sign-in, sign-up, fields) · [dialogs-and-sheets.md](dialogs-and-sheets.md) (sheets, popovers) · [states.md](states.md) (first-use empty states, loading, errors) · [landing-page.md](landing-page.md) (images, the phone rule) · [settings.md](settings.md) (where deferred choices live) · foundations: [controls](../foundations/controls.md), [typography](../foundations/typography.md), [color](../foundations/color.md), [motion](../foundations/motion.md), [accessibility](../foundations/accessibility.md) · HIG digest: [onboarding](../research/hig-digest/onboarding.md), [writing](../research/hig-digest/writing.md), [sheets-and-modality](../research/hig-digest/sheets-and-modality.md)
