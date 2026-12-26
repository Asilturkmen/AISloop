# Craft

Values from Astra's real stylesheets. They show how small the steps are. Start near them, then adjust by looking.

## Type

Two families: one with character for names and headings, one quiet for the interface. A technical product needs only one. Choose the heading face with the real words and figures that will be large, and check the letters of your language (İ, ı, Ş, ğ) at small and at large size. Local WOFF2 files, with their licence.

| Use | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Headline of an opening | 70–130px, up to 175 in a narrow face | 500–700 | 0.94–1; up to 1.2 where tails and dots meet (Turkish ğ, ş, İ) | −0.03 to −0.045em |
| Section heading on a page | 46–70px | 500 | 1.03; in Turkish about 1.14 | −0.04em |
| Page title in an app | 34–54px (21px in a dense tool) | 500–600 | 1.05 | −0.03em |
| Section heading in an app | 17–18px | 650 | 1.3 | −0.012em |
| Name or date in a card | 25–29px | 500 | 1.05 | −0.025em |
| Lead paragraph | 18–22px | 440 | 1.48 | −0.02em |
| Interface text | 14–15px | 500, names 600–650 | 1.42 | 0 |
| Secondary text | 13px | 450 | 1.4 | 0 |

- Use the weights in between: 440, 525, 590, 650. Most of an interface needs small steps.
- A section heading is never smaller or paler than the rows below it.
- `text-wrap:balance` for headings, `pretty` for paragraphs, then look. A last line with one word on it gets rewritten.
- Figures that are compared: `tabular-nums`, right-aligned. Look at the 1: in some faces it then stands alone ("1 89", "1 4.10"). Then use it only in columns, and leave large figures and times in a line as the face sets them.

## Colour

**Take it from the picture**, in this order:

1. **The page:** the measured ground of the picture, or an off-white that suits it. Panels a step lighter.
2. **The ink:** a very dark version of a colour that's there, not black. Muted text from the same family, at 4.5:1 or better.
3. **One accent:** the colour of the object. For the mark, the selected tab, the main button and one small spot. Three or four places.
4. **Lines:** the page colour, darker.
5. **States:** dark text on a pale tint of the same hue, always with a word or an icon. One hue means one state, everywhere. If the accent is red, a problem must still look different.

Measure twice: the text on its own ground, and one ground against the one beside it. Then look at the screen in grey.

## Surfaces and parts

- Radii: 8–10 for controls, 18–19 for panels, 24–28 at the top of a sheet on the phone. Inner radius = outer minus the gap.
- A panel has a 1px border slightly darker than the page and a shadow you can barely see, tinted with the ink: `0 4px 14px #49331604, 0 2px 3px #49331604`. Not everything needs a box.
- **Button:** 42px high in a tool, 48 for the main action, 64 on a landing page. One filled button per view. It moves 1px when pressed.
- **Row:** 50–68px, a picture or initials, the name, one detail, one quiet action.
- **Tabs:** plain words, the selected one in ink with a 3px line. **Filter:** 35px, the count inside.
- **Focus:** a 3px ring in a colour that isn't your error colour, offset 3px. A dialog puts the focus on its title.

**Space:** ask of two neighbours, do I want to read these in one glance? A heading stands nearer to what follows than to what came before. Things with the same job start on the same line. Measure what's seen, not the box: tails and dots take room.

## The mark

Every product gets a small mark and a wordmark, even a prototype. Two or three shapes drawn from the product's own object, one or two colours, a few hundred bytes of SVG. The wordmark is the heading face, a little heavier and tight. The mark returns in the header, the favicon, the footer.

Icons: one set, 24px grid, one stroke of about 1.65, round caps, `currentColor`, beside their word. Give the subject its own icons.

## Motion

One characteristic movement tied to the subject (the pot lifts off the shelf and flies into the load, 340ms). Everything else is quiet: 150ms colour changes, a row that glows for three seconds after it was added. Nothing appears on scroll. With reduced motion the result appears in place.

## Words

- Someone is speaking. The interface uses the trade's words.
- Buttons say what will happen, truthfully: "Mark as firing", since the app doesn't light the kiln.
- Say each thing once. If the title, a badge and a sentence all say "ready", two of them go.
- Uncertain things sound uncertain: "Estimated pickup".
- No invented customers, quotes, awards or statistics. A demo says so, in small type, where it matters.
