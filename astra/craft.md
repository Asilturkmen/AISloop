# Craft

Values are taken from the stylesheets of real Astra jobs in [`examples/`](examples/). They show how small the steps are. Start near them, then adjust to your typeface and product by looking.

## Loudness

Most of what you see as "refined" is restraint in everything that isn't the point.

- One thing at full strength per view: the object, or one number, or one sentence. One filled button in the primary colour.
- Everything else is close to the page: thin warm lines, muted small text, tints instead of fills.
- **Quiet isn't bare.** Turning things down means smaller areas of colour, not none. A status keeps its icon and its colour, a person their tinted initials, a menu item its icon. If a list has become grey text between hairlines, you went too far. But a pale ground behind every status in every row is a column of boxes: keep it for the one that has to be found ([lesson 3](lessons/3-colour.md)).
- **Lettering is not a picture.** One large headline is fine. A screen built from giant letters or numerals shouts with every line and says no more than small ones would. The owner turned down two of them in a day.
- **Squint test.** Shrink the screenshot to 300px wide. You should see one or two shapes and calm. If you see an even mosaic, turn things down: fill to tint, tint to nothing, border to space.
- Large areas of saturated colour only when the picture sits on them (a mint page under a red radio). In a tool, solid colour belongs in small things that are a map of something, such as the 36px bunk tiles in the hut's bed plan, and not in bars and blocks across the page.

## Type

Two families are typical: one with character for names and headings, one quiet for the interface. Sometimes a third, handwritten, for a single note. One family is right for a technical product.

| Product | Headings | Interface |
|---|---|---|
| Repair workshop | Fraunces, with an italic for one word | DM Sans |
| Pottery studio | Newsreader | DM Sans |
| Mountain hut | Fraunces | DM Sans |
| Error tracker for developers | Inter, very large and tight | Inter, plus a monospace for hashes and code |
| Invoicing for freelancers | Bricolage Grotesque | DM Sans |

Choose the heading face with the real words and figures that will be large. Check that it has your language's letters.

**Use the weights in between.** Variable fonts allow 440, 525, 590, 650, and Astra uses them. Regular against bold is a big step, and most of an interface needs small ones.

| Use | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Poster headline, serif | `min(8.5vw, 129px)` | 500 | 0.94 | −0.044em |
| Page title in an app, serif | 39–56px | 500–570 | 1.02 | −0.043em |
| Section heading | 46–70px on a page, 32px in an app | 500 | 1.03 | −0.04em |
| Name or date in a card | 25–29px | 500 | 1.05 | −0.025em |
| Wordmark | 28–37px | 600–630 | 1 | −0.045 to −0.06em |
| Lead paragraph | 18–22px | 440 | 1.48 | −0.022em |
| Interface text | 14–15px | 500 | 1.42 | 0 to −0.015em |
| Button | 14–15px in an app, 18px on a page | 590–600 | 1.1 | −0.02em |
| Secondary text | 13px | 450 | 1.4 | 0 |
| Badge | 12px | 650 | 1.2 | 0 |

- Large serif type set tight loses its word spaces. Add `word-spacing:.035em`, or loosen it.
- Balance or rewrite any text whose last line is a single word: `text-wrap:balance` for headings, `pretty` for paragraphs, then look.
- Figures that are compared go in `tabular-nums` and are right-aligned.
- Turkish, Vietnamese and others need more line height in large headings: check İ, Ş, Ğ against the line above.
- Load fonts as local WOFF2 files with their licence next to them.

## Colour

**Take it from the picture or the material**, in this order:

1. The page: the background of the picture, or a warm off-white (`#f9f7f1`, `#f6f5ef`, `#fbf8ee`). Panels a step lighter (`#fffefa`). Plain white and cold grey are choices for a cold subject.
2. The ink: a very dark version of a colour that's present, not black. Brown-black `#292722` with clay, green-black `#122f2a` with mint. Muted text from the same family (`#736f65`, `#38514b`), at 4.5:1 or better.
3. One accent, the colour of the object: vermilion `#c04c2a`, `#d43a24`, `#de5426`. Use it for the mark, the selected tab's line, the main button **or** the object, one small spot in an icon. Three or four places.
4. Lines: the page colour, darker (`#e2ded3`), or the ink at 30%.
5. Status: soft tint behind, dark text of the same hue, a small dot or icon, always with a word.

| State | Text | Tint |
|---|---|---|
| In progress | `#835817` | `#fbefd5` |
| Waiting | `#675e4e` | `#eeeae1` |
| Ready, done | `#346356` | `#e2efe8` |
| Cooling, informational | `#365e7b` | `#e6eef3` |
| Problem | `#ac3c20` | `#fbe7dd` |

One hue means one state, everywhere, including the phone. If red-orange is your accent, make sure a problem still looks different: icon, word, tint.

A technical product can be light too. Asked for something developers would keep open all day in a field of dark purple tools, Astra chose warm off-white paper, black ink and tomato red. When dark is right, build it as its own scene: canvas `#131416`, raised `#1B1D20`, text `#EDEEF0`, and decide what glows.

## Surfaces

- Radii: 8–10 for controls, 13 for menus, 18–19 for panels, full for chips on a filter row and for a landing page's main button. Inner radius = outer minus the gap.
- A panel: 1px border slightly darker than the page, and a shadow you can barely see: `0 4px 14px #49331604, 0 2px 3px #49331604`. A floating menu: `0 10px 36px #33251116, 0 3px 6px #33251108`. Shadows are tinted with the ink, never black.
- Not everything is in a box. In the pottery app the waiting shelf has no container at all: pots stand on a drawn ledge. Only the load, which is a document, is a sheet.
- Dialogs: the page behind blurs and darkens with a tint of its own colour. On the phone they become a sheet from the bottom with a 24 to 28px top radius.

## Components, finished

- **Button:** 42px high in a tool, 48px for the main action, 64px on a landing page. Icon and label with a 7–13px gap. It moves 1px down, or scales to .97, when pressed. The primary has a faint inner highlight at the top: `inset 0 1px 1px #ffffff22`.
- **Chip filter:** 35px, outlined, the selected one filled with ink. The count is inside it.
- **Tabs:** plain words, muted, the selected one in ink with a 3px accent line sitting *on* the rule below.
- **Progress:** a few segments (8 spots = 8 bars, 6px high) where a count matters. Steps with words for a journey: done is a tick, current is a ring with a dot.
- **Row:** 50–68px, with a picture or initials. Name in 650, person or detail in small muted text, one quiet action on the right.
- **Focus:** a 3px ring in a colour that isn't your error colour (`#427d9e`), offset 3px. When a dialog opens, focus its title, not the close button.
- **Header:** 76px in an app. Mark and wordmark, three or four links, on the right the place and the person. A thin line below.

## Motion

- One characteristic movement, tied to the subject: a pot lifts off the shelf and flies in a small arc into the load, 340ms. Turning from radio to watch cross-fades the object and lets the whole page change colour, 460ms.
- Everything else is quiet: 150ms colour changes, a row that glows peach for three seconds after it was added.
- Nothing appears on scroll. The page is there when you arrive.
- With reduced motion the result appears in place, still marked.

## Words

- The headline is something the visitor would think, or a plain promise. "Is it worth *repairing?*" "Find the deploy that broke it."
- Someone is speaking. The repairer writes "I": "Send me a photo and I'll tell you what I'd charge to fix yours."
- The interface uses the trade's words: load, cone, shelf, pickup, estimate.
- Buttons say what will happen, truthfully: "Mark as firing", since the app doesn't light the kiln.
- Say each thing once. If the title, a badge and a sentence all say "ready", two of them go.
- Uncertain things sound uncertain: "Estimated pickup", "Earliest possible firing".
- No invented customers, quotes, awards or statistics. A demo says it's a demo, in small type, where it matters.
- After an action, say what happened and to what, near where it happened, with an undo when it can be undone.
