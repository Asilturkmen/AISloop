# Trial 3: batch 2, six patterns in one night

Date: 2026-12-04. Question: with six new patterns in the reading order (navigation, tables and dashboards, forms and sign-in, dialogs and sheets, states, onboarding), do fresh agents build those screens the way the patterns describe, and what do the patterns leave open?

The owner asked for the repository to be made ready overnight by a team, with real taste questions collected for the morning. Everything below happened without a board; the choices are in D-015 to D-017.

## Before the trials

- **Drafts.** Six drafters (Claude Fable, one pattern each, in parallel) wrote the pattern files from the foundations, the HIG digest and the two earlier trials. The lead set who owns which rule, then moved what three of them had each defined (button styles) into a new foundation, `foundations/controls.md`, and added nine tokens (D-016).
- **Live examples.** Six builders (Claude Sonnet, medium effort) each built one Kestrel page in `examples/patterns/` from its pattern, with every view and state reachable by URL, and checked it with screenshots and a Playwright run. Between them they reported about seventy gaps and contradictions.
- **Two independent critiques** (Claude Opus, high effort), one per three patterns, plus the shared edits. 14 must fix, 49 should fix, 33 to consider. The serious ones:
  - The sheet snippet made Cancel the form's default button, so Enter cancelled and lost the input; the onboarding snippet did the same with Skip.
  - Three files gave three rules for when a sheet's confirming action is disabled.
  - The table CSS failed four ways when run: the header didn't stick, the corner cell scrolled away, the sticky first column covered the checkboxes, and rows were 61px instead of 52.
  - The navigation CSS let the sidebar scroll away and let a long title push the bar's buttons on top of each other.
  - "No back button on desktop" left a table row's detail page with no way back.
  - Chart fills for teal, green and orange are about 2.2:1 on white; the comparison series was 1.3:1.
  - A red menu item on its highlight fell to 3.9:1 in dark; the tab bar's accent dot on glass to 1.3:1.
  - The token comment pointed the switch knob at a colour that vanishes on the accent in dark.
  - The default dashboard was the tiles + chart + table template the owner had preferred against (p08).
  - Every Phosphor name was checked against the published set (none wrong), and every link and anchor.
- **Fixes.** All findings were applied except four (no further width tokens; menus and dashboards stay in their files). Then each builder brought its example in line with the revised pattern.

## Setup

Two fresh agents with no prior context (Claude Sonnet, medium effort), each in an empty project folder, with a short brief in Turkish: "design using AISloop: <local path>". They could not ask questions. Afterwards each reported what it read, what it chose, how it verified, and what was missing or contradictory. The results were not touched.

| | Zincir | Kiler |
|---|---|---|
| Product | Job tracking for a small bicycle repair shop; used at the counter, sometimes on a phone | A household pantry tracker, phone first, shared by the people in one home |
| Asked for | Sign-in, an overview of the week, the table of work orders (search, filter, sort, bulk status change), a new work order, deleting one, and the empty, loading and offline states | First run and setup, navigation between three sections, the list and an item, adding and editing, delete and "finished" with undo, the item's other actions, and the empty, no-results and offline states |
| Patterns exercised | Forms and sign-in, tables and dashboards, navigation (top bar), dialogs, states | Onboarding, navigation (tab bar and sidebar), list–detail, forms in a sheet, menus and sheets, states, settings |

## What happened

- **Reading order.** Both followed `AGENTS.md`: preferences, the foundations index, ten or eleven foundation files (controls included), the patterns index, the patterns for their screens, the checklist and the token names. Neither read `decisions.md` or `research/`. Zincir read the head and CSS of one example page; Kiler read no example at all and still followed the patterns, so the pattern files carry the rules on their own.
- **Language.** Both interfaces are in Turkish, with Turkish dates and number formats. Kiler's search ignores diacritics ("sut" finds "Süt"), which it found by testing.
- **Zincir's choices:** compact from 700px and comfortable below, sign-in always comfortable; destinations in the top bar (two peer sections) and a tab bar on phones; plain colour with status as a dot and a word (a hollow ring for waiting, one extra hue for "in repair", orange and green with their fixed meanings, red only for overdue); a dashboard that asks one question ("is the week keeping up?") with unboxed numbers, one chart and the table; a dialog for delete because it can't be undone, and a toast with undo for the bulk status change.
- **Kiler's choices:** comfortable, 26px cards, grey selection; sidebar on desktop, tab bar on phones, a two-pane list and detail from 700px; delete and "finished" happen at once with an undo toast and a "Recently deleted" list, and only the irreversible actions get a dialog; a welcome screen built from the real list, then two setup steps that end on the empty pantry; a quick-add sheet with suggestions.
- **Verification.** Both looked at their screenshots and fixed what they saw, and both wrote a click-through script. Zincir also ran axe on ten routes in both themes. Not done by either: increased contrast, 200% zoom, a screen reader.
- **Faults we saw.** Zincir: the phone bar's "+" is a link that kept its underline, list titles on phones are bold, and the page form in compact density looks thin across a 692px column. Kiler: Cancel in the sheet's bar is bold, and the offline banner sits above the pane bars rather than under them (the rule now says where it goes in a split view).

## Gaps the two trials found, and what changed

| Gap | Change |
|---|---|
| The table toolbar sits "under the screen's bar, which keeps the title", but a top bar with destinations has no title | `tables-and-dashboards.md`: the page title sits above the toolbar in that case |
| "Five to eight columns" and "stripes from eight" overlap | Stripes from nine columns |
| Where a row's menu goes in the phone list | No More button in list rows; the actions live on the detail screen |
| Do dialogs and sheets follow the page's density | `dialogs-and-sheets.md`: all four surfaces follow the page they open from |
| How to count "one to three fields" for the disabled confirming action | Selects, steppers and switches all count as inputs |
| No rule for checkbox groups, repeatable rows (parts, line items) or multi-select grouped rows; native date fields come out a different height | `forms.md`, choosing a control: all four added |
| In the forms CSS the field rule out-ranked the invalid rule, so the red border never showed | Selector fixed |
| What the tab bar's dot means | `navigation.md`: something arrived in that section since the person last opened it |
| A chip is described only as an active filter; how is a filter chosen | `controls.md`: a menu button that shows its value |
| The pushed detail screen on a phone has no stated bar title | `list-detail.md`: no bar title; the item's title is the `<h1>` in the content |
| "Until the person's next action" against the 8 seconds of a toast on touch | `states.md`: reworded so the two agree |
| Turkish endings glued to names; date and number formats | `AGENTS.md`, interface language: three lines |
| `capture.mjs` fixed the locale at en-US, and its file names surprise | `--locale` option; `AGENTS.md` says what it writes |

Not changed: both agents wanted tokens for a stepper's width and a switch's knob. Those stay one-off sizes under the checklist's rule.

## Board

Round 5, on a new review board (the earlier board could not be reached from the session): 39 items to vote on.

- **Five questions for the owner**, each as a pair of images with one thing changed: field shape (capsule or rounded rectangle), the sheet's confirming action (filled or text), the phone tab bar (attached or floating), a dashboard's numbers (plain or boxed), the phone welcome screen (image first or text first). Ids `r5q1`–`r5q5`; answers A, B, both, or depends.
- **Twenty trial screens**, ten per product. Ids `r5t301`–`r5t310`, `r5t401`–`r5t410`.
- **Fourteen Kestrel example screens.** Ids `r5k01`–`r5k14`.
- One free note (`r5general`), beside the list of what was decided without asking.

**Result: pending.** The six patterns were built correctly by agents that had never seen them; they count as done once the owner has voted and the answers are in `preferences.md`.
