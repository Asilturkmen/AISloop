# Forms and sign-in

## When

Any screen where people type or choose values and then commit them: creating or editing a record, a contact or checkout form, and the sign-in family (sign in, sign up, reset password, verification code).

Not for settings that apply at once ([settings.md](settings.md)), for search and filter fields that act while you type ([controls.md](../foundations/controls.md#search-field), [tables-and-dashboards.md](tables-and-dashboards.md)), or for first-run flows ([onboarding.md](onboarding.md)). The sheet or dialog that holds a form is described in [dialogs-and-sheets.md](dialogs-and-sheets.md).

## Anatomy

```
Stacked fields: a page (≥ 700px)         Grouped rows: a sheet              Phone (< 700px): sign-in
┌───────────────────────────────────┐    ┌────────────────────────────┐    ┌──────────────────────┐
│          New survey site          │    │ Cancel Edit observer [Save]│    │ Kestrel              │
├───────────────────────────────────┤    ├────────────────────────────┤    │                      │
│ Site name                         │    │  Observer                  │    │ Sign in to Kestrel   │
│ ( North gate                    ) │    │ ┌────────────────────────┐ │    │                      │
│ Grid reference                    │    │ │ Name    Ada Marsh      │ │    │ Email                │
│ ( SK 123 45 )                     │    │ │ Email   ada@moor     ⚠ │ │    │ ( ada@moor.org     ) │
│ ⚠ Use two letters and six digits. │    │ │ Role    Counter      ⌄ │ │    │ Password             │
│ Notes (optional)                  │    │ └────────────────────────┘ │    │ ( ••••••••••     ◎ ) │
│ (                               ) │    │  Enter the whole address,  │    │ Forgot password?     │
│ (                               ) │    │  like name@example.com.    │    │ (      Sign in     ) │
│ ( Add site )  ( Cancel )          │    │                            │    │ New here? Create an  │
└───────────────────────────────────┘    └────────────────────────────┘    │ account              │
                                                                           └──────────────────────┘
```

Parts of a **stacked field**: label, field, then one line of help or the error. Parts of a **grouped row**: label leading, input trailing, help or error in the group footer. A form ends in **one primary button** that names what happens.

## Rules

### Which layout

| | Stacked fields | Grouped rows |
|---|---|---|
| Looks like | Label above a bordered field | A settings group: label leading, input trailing |
| Use for | Sign-in family, public forms (contact, checkout), long text, any field that needs its own help or error line, forms filled once | Short values inside app UI: a sheet that edits a few fields, a quick "new item", details edited often |
| Surface | The page (`--color-bg`), no card around the form | `--color-bg-grouped-item` cards on `--color-bg-grouped`; in a sheet, `--color-bg-elevated-grouped-item` cards on `--color-bg-elevated-grouped` ([dialogs-and-sheets.md](dialogs-and-sheets.md#all-four-surfaces)) |

- One layout per form. If any field needs a paragraph of text or more than a footer line of explanation, the whole form is stacked.
- **Title:** inside an app the form's name is the screen's bar title, small and centred, and the page has no second title. A page with no app bar (the sign-in family, a public form) starts with its title in `--text-title-1`.

### Stacked fields

- **Every field has a visible label above it**: `--text-subheadline` in its emphasized weight, `--color-label`, `--space-8` above the field. Labels are nouns in sentence case with no colon ("Grid reference"). Labels wrap; they are never truncated.
- Field: `min-height: var(--control-height)`, `padding-inline: var(--pad-row-x)`, 1px `--color-border-control` border, no fill (on `--color-bg-grouped`, fill it with `--color-bg-grouped-item`), text in `--text-body` at `--text-field-size`. The border is the field's only outline, so it must be this token (3:1), not a separator colour. Focus is the standard focus ring around the field, not a border colour.
- Radius: `min(var(--radius-control), calc(var(--control-height) / 2))`. Single-line fields come out as capsules in comfortable and 8px in compact; a text area keeps the same corner instead of turning into a huge pill.
- **Placeholder** is only an example of the format ("name@example.com"), in `--color-label-secondary`. Never the label, never an instruction, never the only place a rule is stated.
- **Help text** sits under the field: `--text-footnote`, `--color-label-secondary`, one line, linked with `aria-describedby`. State password and format rules here before people type, not after they fail.
- **One column.** Fields share the column's width (form column at most `--width-content-narrow`; sign-in column `--width-form`). Shorten a field only when the length is known, in `ch` plus the field's padding (a postcode or a code: `calc(10ch + 2 * var(--pad-row-x))`); put two fields side by side only when they are one thing (city and postcode, expiry and security code), and never below 700px.
- Spacing: `--space-24` between fields (`--space-16` in compact), `--space-32` above the buttons. Sections of a long form get a `--text-title-3` heading and `--space-40` above it.
- **Required and optional:** ask only for what the task needs; delete optional fields before marking them. Mark whichever is rarer: when most fields are required, add "(optional)" to the others; when most are optional, add "(required)". Never both. In `--color-label-secondary`, inside the `<label>`. No asterisks.

### Grouped rows

- Follow the row rules of [settings.md](settings.md): `--row-height`, `--pad-row-x`, separators inset to the text. A row with a text input uses `padding-block: calc((var(--row-height) - var(--control-height)) / 2)`.
- The row is the `<label>`: tapping anywhere in it focuses the input. The input has no border or fill of its own; the focus ring goes on the whole row, drawn inside it (`outline-offset: calc(-1 * var(--focus-ring-width))`), and the input's own ring is turned off.
- **Labels share one column** (as wide as the longest label, at most 40% of the row), and every input starts at the same edge with left-aligned text, so the values line up like a list. Read-only values in an info row stay trailing and secondary.
- A select row shows the current value and `caret-up-down`. A text area gets a row of its own with the label as the group header.
- Help and errors go in the **group footer**. An optional row says so in its label, as in a stacked form.

### Choosing a control

| The value | Control |
|---|---|
| On or off, applied at once (grouped rows) | Switch |
| On or off, sent with the form ("Stay signed in") | Checkbox; label on its trailing side |
| One of 2 or 3 short options | Segmented control |
| One of 2 to 5, each needing a line of explanation | Radio group (`<fieldset>` + `<legend>`) |
| One of 4 or more short options | `<select>` (a menu row in grouped rows); from about 20, a searchable combobox |
| Several of a set | Checkboxes in a `<fieldset>` whose `<legend>` looks like a field label, stacked `--space-8` apart. In grouped rows: one row per option with a trailing `check` (a real checkbox inside the row's label) |
| Date or time | Native `<input type="date">` / `type="time"`, given the same height, padding and radius as a text field; a custom calendar only for ranges |
| A list of items people add to (parts, line items) | One row per item: its fields side by side with small labels above the first row only, a trailing remove button (`x`, named "Remove part 2"), and a grey "Add part" button under the rows. Below 700px each item stacks into its own group |
| A small whole number | Field with minus and plus buttons (`minus`, `plus`) |

- Offer a choice instead of typing whenever the values are known. Prefill what the app already knows (today's date, the last site used); never prefill a password.
- Checkboxes and radios are the native controls with `accent-color: var(--color-accent)`, sized `--icon-size`, with the label inside the hit area (`min-height: var(--hit-min)`). One control type per kind of choice in a form: don't mix switches and checkboxes for the same job.

### Validation and errors

- **Don't validate a field while it is first being typed.** Check format when a field that holds a value loses focus (email, grid reference). An empty required field is reported on submit, not on blur, so nothing shifts under the pointer. Once a field shows an error, re-check on every keystroke so the error leaves the moment it is fixed.
- Rules that must hold before continuing (a new password's length) are shown up front as help text and tick off live: `circle`, then `check-circle` (`fill`) in `--color-green-text`, always beside the rule's text.
- On submit, check everything and show every error at once. Never clear what people typed (except passwords).
- **Field error:** takes the place of the help line: `warning-circle` icon plus text in `--text-footnote`, `--color-red-text`; the field's border turns `--color-red-text`; `aria-invalid="true"`. In grouped rows: `warning-circle` trailing in the row and the message in the group footer.
- The message says how to fix it, in the app's voice: "Use two letters and six digits, like SK 123 456", not "Invalid input", "Oops" or an error code. It names no one as guilty.
- **Form error** (the server refused, the network failed): one message between the last field and the buttons (`--space-24` below the field, `--space-16` above the buttons; in a sheet, at the top of the body), in a box with `--radius-lg` and `--pad-group`: a `warning-circle` in `--color-red-text`, text in `--color-label`, `role="alert"`. The box is one layer above what it sits on: `--color-bg-secondary` on a page, `--color-bg-tertiary` in an elevated surface, `--color-bg-elevated-grouped-item` in a grouped sheet. No tinted red panel.
- **Focus after a failed submit:** the first invalid field. A form with more than about eight fields or more than one section gets an error summary above the first field instead: a heading ("Fix 2 fields to continue"), then one link per error to its field; focus moves to the summary (`tabindex="-1"`).

### Buttons and submitting

- **One primary button**: accent fill, same height as the fields. Its label is a verb and what it acts on, in sentence case: "Add site", "Create account", "Send reset link". Not "Submit" or "OK", and not "Continue" on a step that commits data.
- Page forms: buttons sit under the last field at the leading edge, primary first, then Cancel as a grey button ([controls.md](../foundations/controls.md#button-styles)), `--gap-control` apart, both at natural width. In a single narrow column (the sign-in family) the primary button spans the column.
- In a sheet: Cancel leading and the confirming action trailing in the sheet's bar; no second row of buttons at the bottom.
- The order differs on purpose. Page-form buttons line up under the fields and are read in that order, so the primary comes first; dialogs and sheet bars put it last (trailing), as Apple does. Never mix the two on one surface.
- **Page forms keep the primary button enabled**; pressing it with errors shows them. A disabled button can't say what is missing. The one exception is a short sheet ([dialogs-and-sheets.md](dialogs-and-sheets.md#sheet)).
- Enter submits from any single-line field (a real `<form>` with a `type="submit"` button). Esc cancels only inside a sheet or dialog.
- While submitting, the button works as in [controls.md](../foundations/controls.md#disabled-and-working) ("Signing in…"). No full-page overlay.
- Success moves on (to the new record, or back where the form was opened) or shows the saved state. No success page for routine saves ([states.md](states.md)).

### Long forms, steps and unsaved changes

- More than about ten fields, or distinct stages (details, then payment): split into steps, one topic each. Show "Step 2 of 4" as text (`--text-footnote`, `--color-label-secondary`) above the step's title. Buttons at the leading edge: Back as a grey button, then Continue (primary); only the last step names the outcome ("Place order").
- Each step validates before moving on, has its own URL, and keeps its values when people go back.
- **Explicit save or immediate, never both on one screen.** A form that creates something, or whose fields depend on each other, saves with a button; settings apply at once.
- Leaving a form with unsaved changes asks first, in a dialog with "Keep editing" and "Discard changes" ([dialogs-and-sheets.md](dialogs-and-sheets.md)); closing the tab uses `beforeunload`. An untouched form closes without asking.

### Sign-in family

- One centred column (`--width-form`) on `--color-bg`, starting `--space-64` from the top on desktop and `--space-32` on phones. No card, no shadow, no gradient or stock illustration beside it. Always comfortable density, whatever the app uses.
- **Order:** the wordmark, a title in `--text-title-1` ("Sign in to Kestrel"), the fields, the primary button, the link to the other screen ("New here? Create an account"), then a hairline with "or", then third-party buttons.
- **Sign in:** email and password on one screen, so a password manager fills both. "Forgot password?" is a link (`--color-accent-text`) under the password field. Split it into email first, then method, only when the project uses passkeys, magic links or single sign-on.
- **Password field:** a show/hide button inside the trailing end (`eye` / `eye-slash`, `aria-pressed`, named "Show password"), with `padding-inline-end` on the field so text never runs under it. No "confirm password" field: the show button replaces it. Say "Caps Lock is on" in the help line when it is.
- **Sign up:** ask for the minimum (email and password; a name only if the first screen uses it). The password rule is a minimum length, shown as help text. Terms are one sentence with links under the button; a checkbox only where the law needs explicit consent.
- **Reset password:** one email field and "Send reset link". The next screen says the same thing whether or not the account exists ("If ada@moor.org has an account, a link is on its way") and offers to send it again. The link opens one new-password field and then signs the person in.
- **Verification code:** one field, not six boxes (boxes break paste and autofill), `calc(10ch + 2 * var(--pad-row-x))` wide, `font-variant-numeric: tabular-nums`. Say where the code went ("a••@moor.org"). It may submit when the last digit arrives if the help line says so ("Signs you in when the code is complete"); keep a "Verify" button for people who paste and check. Offer "Send a new code" after 30 seconds and "Use a different email".
- **Third-party sign-in:** equal-size outlined buttons ("Continue with <provider>"), never the accent. Use the provider's official mark and follow its button guidelines; where they prescribe a look, theirs wins. The project supplies the asset: don't draw a logo or take one from the icon set; without it, use a text-only button and tell the user what is missing. At most three, the most used first.
- **Failures:** wrong details: "That email and password don't match." under the password field, without saying which is wrong. Keep the email, clear the password and put focus in it; mark both fields invalid and link the one message to both with `aria-describedby`. Too many attempts: say when to try again and offer the reset. Expired link or code: say so and offer a new one. After signing in, return people to the page they were trying to reach.

## Narrow screens

- Stacked forms are already one column: fields fill the width inside `--gutter`; labels stay above.
- Grouped rows keep label leading and input trailing. When the group is narrower than 20rem (a container query), stack label above input (`--text-footnote`, `--color-label-secondary`) for every row of that group. At 390px a group is about 22rem and stays label-leading.
- The on-screen keyboard covers the lower half of the screen. Keep the primary button right after the last field in the flow, not fixed to the bottom of the viewport; scroll the focused field into view.
- Input text never goes below 16px on touch (`--text-field-size` handles it), or iOS zooms the page. Set `enterkeyhint` ("next", "go", "send") and the right `type` and `inputmode`, so the keyboard matches the field.

## States

- **Disabled:** text in `--color-label-tertiary`, border `--color-separator`; say why nearby. Don't disable what you can hide. **Read-only** values are plain text or an info row, not a greyed-out field.
- **Loading an edit form:** keep the labels and layout, fields disabled until their values arrive. No skeleton shimmer.
- **Failed submit:** every value and the scroll position stay as they were.
- **Autofilled:** let the browser's autofill tint show; check the text stays readable in dark.
- **Long content:** a text area grows with its content, from three lines to ten, then scrolls. A long value in a single-line field scrolls inside it; the label and the error never truncate.

## Web translation

```html
<form class="form" method="post" action="/sites" novalidate>
  <div class="field">
    <label for="grid">Grid reference</label>
    <input id="grid" name="grid" autocomplete="off" autocapitalize="characters" spellcheck="false"
           required aria-invalid="true" aria-describedby="grid-msg">
    <p id="grid-msg" class="field-error"><i class="ph ph-warning-circle" aria-hidden="true"></i> Use two letters and six digits, like SK 123 456.</p>
  </div>
  <div class="field">
    <label for="notes">Notes <span class="optional">(optional)</span></label>
    <textarea id="notes" name="notes" rows="3"></textarea>
  </div>
  <div class="form-actions"><button class="btn btn-primary" type="submit">Add site</button> <a class="btn btn-grey" href="/sites">Cancel</a></div>
</form>

<!-- Grouped rows: the row is the label; the card shares one label column -->
<ul class="group-card">
  <li><label class="row"><span class="row-label">Name</span> <input name="name" autocomplete="name" value="Ada Marsh"></label></li>
</ul>
```

```css
.field { display: grid; gap: var(--space-8); }
.field :is(input:not([type="checkbox"], [type="radio"], [type="range"]), select, textarea) {
  width: 100%; min-height: var(--control-height); padding-inline: var(--pad-row-x);
  background: none; color: var(--color-label); border: 1px solid var(--color-border-control);
  border-radius: min(var(--radius-control), calc(var(--control-height) / 2));
  font: var(--text-body); font-size: var(--text-field-size); letter-spacing: var(--text-body-tracking);
}
.field textarea { --_pad: calc((var(--control-height) - var(--text-body-leading)) / 2); padding-block: var(--_pad); resize: vertical;
  field-sizing: content; min-block-size: calc(3lh + 2 * var(--_pad)); max-block-size: calc(10lh + 2 * var(--_pad)); }
.field :is(input, select, textarea)[aria-invalid="true"] { border-color: var(--color-red-text); }   /* same :is() base, or the field rule out-ranks it */
.group { container-type: inline-size; }
.group-card { display: grid; grid-template-columns: fit-content(40%) minmax(0, 1fr); }
.group-card > li, .group-card .row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; column-gap: var(--space-16); }
.row:has(input:focus-visible) { outline: var(--focus-ring-width) solid var(--color-focus-ring); outline-offset: calc(-1 * var(--focus-ring-width)); }
.row input:focus-visible { outline: none; }                      /* the row draws the ring */
@container (max-width: 19.99rem) { .group-card { grid-template-columns: minmax(0, 1fr); } }   /* label above input */
```

- `novalidate` turns off the browser's own error bubbles so the inline messages are the only ones; keep `required` and `type` for semantics.
- `field-sizing` is recent: keep `rows="3"` for browsers without it. With it, `rows` is ignored and the `min-block-size` gives the three lines.
- A `<select>` takes few styles unless it has `appearance: none`; then give it the field's border and a trailing `caret-up-down`. A number stepper is a text field with `inputmode="numeric"` between two buttons named "Decrease count" and "Increase count".

| Field | Attributes |
|---|---|
| Email on sign in | `type="email" autocomplete="username" autocapitalize="none" spellcheck="false"` |
| Password | `autocomplete="current-password"`; when setting one, `"new-password"` |
| New-password screen | Also a read-only or hidden `autocomplete="username"` field, so the manager saves the pair |
| Verification code | `inputmode="numeric" autocomplete="one-time-code"` |
| Name, phone, address | `autocomplete="name"`, `type="tel" autocomplete="tel"`, `"street-address"`, `"postal-code"` |
| Amounts | `inputmode="decimal"`, shown with `Intl.NumberFormat`. `type="number"` only for things that are counted |

One `<form>` per task, real `name` attributes, and never block paste: password managers depend on all three.

Live example: [`examples/patterns/forms.html`](../examples/patterns/forms.html).

## Don't

- Don't use the placeholder as the label, or a floating label that shrinks into the border.
- Don't validate on the first keystroke, and don't show errors in an alert or a toast far from the field.
- Don't disable the primary button of a page form to signal missing input.
- Don't add "confirm email" or "confirm password" fields, password rules beyond a minimum length, or a verification code split into separate boxes.
- Don't put the sign-in form in a floating card over a gradient, or beside a stock illustration.
- Don't draw provider logos or give a third-party button the accent. Don't add a Reset or Clear form button.
- Don't put labels in a leading column on a stacked form: it breaks with long labels, translations and 200% zoom.

## Related

[settings.md](settings.md) (rows, apply at once) · [dialogs-and-sheets.md](dialogs-and-sheets.md) (the sheet, discard dialogs) · [states.md](states.md) (loading, page errors, toasts) · [onboarding.md](onboarding.md) · foundations: [controls](../foundations/controls.md), [layout-and-spacing](../foundations/layout-and-spacing.md), [color](../foundations/color.md) (destructive and error red), [accessibility](../foundations/accessibility.md), [radii](../foundations/radii.md) · HIG digest: [text-fields](../research/hig-digest/text-fields.md), [pickers-and-value-controls](../research/hig-digest/pickers-and-value-controls.md), [toggles](../research/hig-digest/toggles.md), [buttons](../research/hig-digest/buttons.md), [writing](../research/hig-digest/writing.md)
