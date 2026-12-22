# Decisions

Every decision about the repository and the design language, newest at the bottom. A decision is changed only by adding a new entry that supersedes it; old entries stay for the record.

Format: `D-NNN · date · decision`, then the reason and, for design decisions, the evidence (board, vote, source).

---

## Repository

**D-001 · 2026-11-19 · AISloop is a plain-Markdown rulebook that agents read on request.**
Not a plugin or an installed tool. A user hands the repo to an agent ("design X using AISloop"); the agent reads it and follows it unless told otherwise. Projects that don't mention it are unaffected. A Claude Code plugin wrapper may be added later as an optional shortcut.

**D-002 · 2026-11-19 · Public repository, MIT license.**
Anyone may use it. It holds design preferences only, no personal information.

**D-003 · 2026-11-19 · No third-party assets in git.**
Screenshots of Apple or other products stay in `research/_private/` (ignored by git) and on private review boards. The repo holds our own rules, our own example code and links to sources. No Apple logos, icons or fonts. Reason: copyright and trademark; also, the value is in the distilled rules, not the images.

**D-004 · 2026-11-19 · Rules are written in English.**
The main readers are agents: English costs fewer tokens and matches design vocabulary and Apple's own documentation. Only the README has a Turkish version (`README.tr.md`). Review boards and discussion with the owner are in Turkish.

**D-005 · 2026-11-19 · Research first, architecture follows.**
Order: (0) minimal skeleton → (1) taste calibration board → (2) foundations (type, colour, spacing, materials, motion) with live examples → (3) final structure and `AGENTS.md` entry point → (4) patterns one at a time, each tested in a real project. Reason: folders designed before content is known are guesses; research without the owner's votes would encode an average of Apple rather than a chosen taste.

**D-006 · 2026-11-19 · Every research round ends with a visual review board.**
A private web page showing options side by side, with like / dislike / unsure and a note field per item. Votes are stored with the board and read back directly. Results become entries in `preferences.md` and here.

**D-007 · 2026-11-19 · Web first.**
Rules are framework-agnostic web (CSS custom properties, with a Tailwind mapping). React Native may be added later as a separate layer.

**D-008 · 2026-11-19 · Apple Design Resources (UI kits) are never opened.**
The licence (LYL142, 2023-06-21) applies on use, limits use solely to mock-ups for software that runs only on Apple operating systems (§2A), forbids using the resources to create documentation, website content or other work product (§2B) and forbids derivative works (§2D). AISloop is web documentation, so even studying the kits would fall outside the licence. Values come instead from sources whose terms allow it: the public HIG and WWDC sessions, screenshots of Apple's shipping apps (kept private, D-003), the CSS of Apple's public web apps (values as facts, no code copied), Apple's open-source Swift-DocC-Render (Apache 2.0, with attribution), and measurements of the owner's own devices.

**D-009 · 2026-11-20 · Two registers: app UI and product/landing pages. Ban carelessness, not styles.**
AISloop covers app interfaces (Apple app language) and product/landing pages (expressive, apple.com-like: large type, strong imagery, atmosphere). The anti-slop rules target careless execution (generic copy, interchangeable layouts, decoration without purpose, placeholder content, unchecked details, surface imitation), not looks that happen to be popular with AI tools. Evidence: p09 (marketing language chosen for a product page), follow-up notes on four counter-examples ("slop, but the atmosphere is beautiful"), and the owner's statement: "if the design is really beautiful, include it; the difference between trash AI slop and quality is what matters". Results: `research/01-taste-calibration/results.md`.

**D-010 · 2026-11-22 · Foundations fixed after the round-2 board.**
Accent stays our deeper blue (#0a6ee8 light, #0070ee dark), not Apple's #0088ff (r2p02 A). Dark mode base stays dark grey #1f1f1f with an even lighter-going ladder, not black (r2p03 A). Comfortable body stays 17px: the owner saw no difference between 17 and 16 (r2p01), so the measured iOS value wins. Hero headline size (88 / 64px), headline weight (700 / 600) and comfortable card radius (26 / 16px) are per-project choices (r2p04–r2p06 "depends"); the defaults stay 88px, 700 and 26px, and `foundations/typography.md` and `foundations/radii.md` say when to switch. Landing pages are always comfortable and show the app at comfortable size, after the compact version of the example page was disliked (r2i02). Results: `research/02-foundations/results-round2.md`.

**D-011 · 2026-11-22 · Icon set: Phosphor (MIT).**
It reproduces how SF Symbols works as a system (matching weights, outline and fill pairs, a layered duotone) best of the three open sets compared (Phosphor, Lucide, Heroicons); Lucide at 1.5px stroke is the fallback for outline-only projects. SF Symbols stay out of everything except `apple-native/` (licence). Comparison: `research/02-foundations/tokens-rationale.md` §7. Decided without a board, per D-012.

**D-012 · 2026-11-22 · Boards ask only real taste questions.**
Details that are minor, or that obviously change from project to project, are decided by the lead, recorded with the reason, and reported to the owner in a line; they don't go to a board or a follow-up question. Owner, after round 2: "don't make me pick everything; if something obviously changes per project or is very minor, you can decide it". Extends the round-1 rule that page-type decisions are never asked.

**D-013 · 2026-11-22 · Entry point and project setup.**
Agents start at `AGENTS.md`: a short reading order (preferences, foundations index, the foundation files the task needs, tokens, the example), how to tell which parts apply (`apple-native/` only for Apple-only native apps, described by the folder, not enforced by a rule, per the owner's wish), register first, project choices made by the agent without asking, image order, interface language, and `checklist.md` before calling anything done. A project that keeps AISloop copies `tokens.css` unedited, overrides in its own CSS, records its choices in `DESIGN.md` (from `templates/DESIGN.md`) and adds one line to its agent instructions. Tested with a fresh agent on a fictional product (`research/03-entry-point/trial-1.md`); its gaps were fixed the same day.

**D-014 · 2026-11-22 · Pattern choices made without a board (D-012).**
Settings apply immediately, with no Save button; changes that need validation open a sheet with Cancel and Done (Apple's own settings behave this way). List–detail panes: three panes from 1000px, the sidebar hidden behind a toggle between 700 and 1000px, one pane at a time below 700px (the breakpoints already used by the foundations). With accent selection, only the pane that has keyboard focus shows the accent and the others show grey (macOS Mail and Finder behave this way; recorded in `foundations/color.md`). Landing pages never show the product inside a device frame or fake window chrome (device artwork is Apple's, D-003; fake window chrome was rejected in round 1). Ctrl/⌘ + F stays with the browser; list search uses `/`. Patterns: `patterns/`; plan and critique: `research/04-patterns/PLAN.md`.

**D-015 · 2026-12-04 · Pattern choices for batch 2, made without a board (D-012).**
Six patterns were added in one night while the owner was away: navigation, tables and dashboards, forms and sign-in, dialogs and sheets, states, onboarding. Where Apple's guidance and the web differ, or the HIG leaves a question open, these were decided by the lead; each file gives the reason next to the rule.
- **Navigation:** on phones a tab bar (up to five sections) or a stack, never a drawer behind a menu button (it hides where you are). The selected tab is marked by a fill icon, the emphasized weight and a grey capsule, all labels in the label colour, and new items by a dot, not a red number: accent or red text on glass fails contrast. Back shows a chevron and the previous title, as batch 1 already did (the current HIG shows the symbol alone); it also appears on desktop where a page replaced its parent. A compact app is comfortable below 700px.
- **Dialogs and sheets:** a modal task on desktop is a centred sheet, not a side drawer. The sheet's trailing action names the result ("Save", "Add") and falls back to "Done"; this replaces "Cancel and Done" in D-014. A destructive button is never the default and never filled, even when it repeats what the person just chose: stricter than Apple, because on the web an irreversible action should not answer Enter. A sheet whose body is grouped rows is grey with white cells in light, as on iOS (two new tokens, D-016).
- **States:** success is silent; undo beats a confirmation. Toasts exist for two cases only (an action that can be undone; something that finished away from where the person is), although Apple has no toast: the web has no system-wide undo. Placeholders are static, with no shimmer; a spinner and a thin indeterminate line are the only loops.
- **Forms:** labels above bordered fields on pages, grouped rows in sheets; validation when a field loses focus; a page form keeps its button enabled and shows the errors on press; one field for a verification code; no "confirm password".
- **Tables and dashboards:** hairlines by default, stripes only from eight columns; status as a dot and a word, coloured only when it needs attention or means done; the table toolbar's "New" is the one named exception to "bar actions are borderless icons". The calm dashboard (p08) is a few unboxed numbers and the table they come from; a chart only when the shape over time is the answer. Chart marks use the `-text` colours, because several fills fall below 3:1 on a light page.
- **Onboarding:** none by default; one welcome screen at most, never a carousel or a coach-mark tour; value before the account; permissions at the moment of use.
- **Wording:** sentence case for buttons, menu items and table headers, although the HIG uses title case in English: one convention in every language.
Real taste questions were kept for the owner and are on the round-5 board: field shape (capsule or rounded rectangle), the sheet's confirming action (filled or text), the phone tab bar (attached or floating), stat tiles (plain or boxed), and the phone welcome screen (image first or text first). Critiques and trials: `research/04-patterns/trial-3.md`.

**D-016 · 2026-12-04 · A controls foundation and nine new tokens.**
Three patterns needed the same button styles, so they moved into one file, `foundations/controls.md`: eight button styles (primary, grey, tinted, text, plain, destructive, outlined, icon), sizes, the working and disabled states, switch, segmented control, checkbox, chip and search field. The switch knob is white in both themes; `--color-control-thumb` is for segmented controls only (in dark it would vanish on the accent). New tokens, all ours: `--width-dialog` (20rem), `--width-popover` (22.5rem), `--width-form` (25rem), `--width-sheet` (35rem), in rem so they grow with the text size; `--duration-spin` (800ms), the one loop; `--color-bg-elevated-grouped` and `--color-bg-elevated-grouped-item` for a sheet of grouped rows (light #f2f2f7 with #ffffff cells; dark the same steps as elevated and tertiary, so a sheet stays lighter than the page).

**D-017 · 2026-12-04 · `apple-native/` filled: the system first.**
For apps built only for Apple platforms the system already is the design language, so the folder translates each foundation and pattern into the native API that carries it (`apple-native/swiftui.md`) instead of porting the web tokens. Three web rules flip there because their reason is gone: the accent is the system accent (the deeper web blue only when the app must match a web sibling), a switch keeps the system colour, and the dark base is the system background rather than the voted dark grey (overriding it breaks elevation and materials). Every API name and minimum OS version was checked against Apple's public developer documentation on 2026-12-04; no Apple Design Resources were opened (D-008).

**D-018 · 2026-12-22 · AISloop's main part is now Astra's way of designing; the Apple part is optional.**
The owner finds the interfaces GPT-6.3 Astra designs in Codex clearly better than Claude Opus's, and wants a repository that hands that ability over: connect AISloop, ask for a design "like Astra", and Opus works that way. Where AISloop isn't connected, none of this applies. `AGENTS.md` became a short router (Astra by default, `APPLE.md` when an Apple look is asked for); the Apple rulebook moved behind `APPLE.md` unchanged. The two are never mixed: the Apple part has fixed tokens and one taste, the Astra part starts from the product each time.

**D-019 · 2026-12-22 · The Astra guide follows what Astra does, not what it says about itself.**
Version 1 was written from interviews: arrange the page by an unusual relationship from the subject, reject ideas that fail a "cancel test", make the first revision large. A fresh Opus given that version produced a literal, loud infographic, no better than without a guide. Astra's own work on real briefs showed the opposite: familiar layouts, one lovingly made object, colour taken from it, a first render close to the final one, and thirty or more small corrections. Version 2 was rewritten from those logs, stylesheets and screenshots. The interviews stay in `astra/source/` as background.

Checked the same night on four briefs (a mountain hut, invoicing, an error tracker, a law office's deadlines), one fresh run each without the guide, with it, and by Astra: `astra/examples/same-brief/`. In our judgement the guided run beat the unguided one each time; Astra stayed clearly ahead on invoicing. On the serious brief unguided Opus was already good, and the guide changed the making and the loudness, not the idea. One run per cell and our own eyes; the owner's choice came later (D-020).

**D-020 · 2026-12-22 · The owner's choice, and the guide corrected after it.**
On the four briefs of D-019 the owner chose Astra each time, guided Opus once beside it (Culprit), and unguided Opus never. This overrules our own reading that the law office was about level. Names were hidden on the page, but our summary came first, so it wasn't strictly blind. We have choices, not reasons. Comparing the pairs, we found three differences that hold across them: guided Opus gives its object a job (four of four apps; Astra none of four, and neither does the dog that was chosen), it writes the news as the largest heading (Astra's five apps name the place, the day or the person), and it reads "quiet" as "bare" (hardly any tinted status badges, the object mostly loose on the page). The guide had caused the second ("it is sometimes the headline itself") and encouraged the third; the rule against the first was there but too weak, and one of its examples broke it. Changed: `astra/README.md`, `web-apps.md` ("The home screen"), `craft.md`, `looking.md`, `making-things.md`, `DESIGN-template.md`.

A fifth brief the same morning (running a block of 24 flats) went against the first point: Astra made the building's windows the flats, lit when the dues are paid, with the totals in figures and a plain list one tap away. Opus with the corrected guide had the same idea and rejected it because of the rule. The owner: "both are good this time, I found it hard to choose, but Astra is still slightly better." The owner picked both, Astra slightly ahead, and had first taken Astra's design for Opus's, so the name didn't decide it. The gap got smaller (one brief, one run each), and "the object never carries a status" was too strict. It now has four conditions (`astra/README.md`, step 3). Two more points came from the pair: one picture carries the screen, not three, and an example's arrangement is not a template.
