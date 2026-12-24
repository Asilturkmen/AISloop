# AISloop

![The word AISloop on warm paper, above a worn pencil sharpened at both ends: one half red, one half blue. The red end has drawn a clay pot, the blue end three ticked lines.](assets/cover.webp)

**Astra's eye, Opus's head. A design guide that puts the two together.**

[Türkçe](README.tr.md)

GPT-6.3 Astra, in Codex, has the better eye. Its screens look as if somebody cared about them. Claude Opus is strong at what a screenshot doesn't show: what the app may claim to know, what happens when two people disagree, what goes wrong on an ordinary Tuesday.

We gave Astra real briefs, watched how it works, and wrote it down for Opus. Connect AISloop to a project and one agent designs with both.

![Nine opening screens: a cat waiting in front of a closed shutter, a lady wiping a copper pan with bread, a pink page counting group messages, a cat asleep on a coffee sack, a tea man in goal, somebody in front of an empty fridge, a cook lifting the last ladle, a guest asleep in a hammock, three players begging an old man](assets/wall.webp)

*All nine are by Opus with this guide. Codex took the photographs, from orders that Opus wrote. The pink one was made on a machine without any image tool.*

<sub>From left to right: "Who's opening tomorrow?" · "Dipping your bread is nothing to be ashamed of." · "You have ten fingers. You need fourteen people." · "Our coffee rests for three days." · "The tea man's in goal again." · "Looking doesn't fill it." · "Whoever comes last gets rice." · "Check-out was at 11." · "We're one short."</sub>

## What each one brings

| 🔴 Astra's eye | 🔵 Opus's head |
|---|---|
| **A layout you already know.** The idea goes into an object, never into a diagram you have to learn. | **What the app can't know, it doesn't show.** For a mountain hut, Opus dropped a map of the hikers: the app only knows their last message. |
| **One thing made with love.** Pots with speckled glaze, a building at night. Everything around it is quiet. | **What if two people disagree?** In a law office, two people count every deadline. If they differ, both dates stand beside the envelope they were counted from. |
| **Colour with a source.** It comes from that one thing, and the accent returns in three or four small places. | **What is awkward for people?** In a block of flats, the reminder comes from the building and not from the neighbour who runs it. Whoever said "I've paid" doesn't get one. |
| **Thirty looks.** It opens its own screens again and again, and finds the word alone on its line. | **Does it hold?** It clicks through its own app, and found that a deadline already past could be saved without a warning. |

The right column is from Opus's own work with this guide. The left one is what the guide teaches.

## The same brief, two hands

*A neighbourhood restaurant with thirty seats. A home page, and a screen on the guest's phone to order from the table.*

| Opus with this guide | Astra |
|---|---|
| ![An elderly lady with pearl earrings wipes a copper pan clean with bread. "Dipping your bread is nothing to be ashamed of."](astra/examples/same-brief/restaurant-4-opus-bread.webp) | ![Two hands take the first pieces from both ends of a pide one metre long. "You from one end, I from the other."](astra/examples/same-brief/restaurant-1-astra-pide.webp) |
| ![A waiter holds the spotless pan up to the light. "Did we wash this one already?"](astra/examples/same-brief/restaurant-4-opus-bread-end.webp) | ![The hands meet over the last two pieces. "We'll meet in the middle."](astra/examples/same-brief/restaurant-1-astra-pide-end.webp) |

Above, how each page opens. Below, how it ends. There were four such sites, two by each of them, with the names hidden. The owner of this repo was to choose the ones they liked, and chose all four.

In that round Opus had also seen a few notes about the owner's taste. So the next one, a phone app, was a stricter test: two new Opus sessions with nothing but this guide, beside two designs by Astra. The owner chose all four again.

## Together

*Opus designs. Astra looks. Opus fixes.*

| The clinic's app before | Opus's design, after Astra had looked at it |
|---|---|
| ![A dark side menu, four number cards and a ruled table](astra/examples/same-brief/clinic-0-before.webp) | ![A wide list of patients with small painted portraits, and a large portrait of a golden retriever with its appointment](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

Astra found eight things in a design we already liked. The worst: the calendar drew appointments as about 45 minutes long, when only the start was known. If Codex is on your machine, the guide makes this look part of the work.

## How it got here

It didn't start there. On the first four briefs Astra was chosen every time, guided Opus once beside it, and Opus without the guide never. Then we looked at why, and corrected the guide. On the next brief the owner hesitated between the two, and on the three after that they chose Opus. Since then we make several small sites for a trade everybody knows, and the owner picks without names. All of them, side by side and with comments: [`astra/examples/same-brief/`](astra/examples/same-brief/). Each was run once and judged by one person, so read them as examples and not as a benchmark.

## Use it

```
You:    "Design the booking page. Use AISloop (github.com/Asilturkmen/AISloop)."
```

To keep it in a project:

1. Add this repository as a folder or a submodule, or give the agent the link.
2. Add one line to `CLAUDE.md` or `AGENTS.md`, with the real path:
   `Before any design work, read <path to AISloop>/AGENTS.md and design the way it says.`
3. Ask for what you need. The decisions are kept in a `DESIGN.md`, so the next screen belongs to the same product.

It's plain Markdown and examples: nothing to install, no framework. It applies only where you connect it, and your brief, brand and existing design always come first.

**It learns your taste too.** One person judged every round, so some of the guide is that person's taste. What you like and don't like is written into the project's `DESIGN.md` in your own words, and outweighs it.

**Codex makes the pictures.** Where one is needed, Opus writes the order, Codex makes it, and Opus judges it and sets it into the page. Without Codex, Opus asks for your own photographs or uses another image tool. If there is none, it builds a page that's good without them and hands you the finished orders, ready to paste into any generator. Layout, type, colour and everything else are Opus's work.

## What's inside

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Where an agent starts |
| [`astra/README.md`](astra/README.md) | The method |
| [`pictures`](astra/pictures.md) | How to choose a picture, order it, judge it and place it |
| [`craft`](astra/craft.md) | Type, colour, surfaces, motion and words, with the values Astra really used |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | Screens people work in, and pages that win someone over |
| [`looking`](astra/looking.md) | How to look at your own screen, with remarks from Astra's logs |
| [`thinking`](astra/thinking.md) · [`drawing`](astra/drawing.md) | For when you're stuck: six briefs where Opus went ordinary, and Astra's recipes for drawings |
| [`lessons`](astra/lessons/) | Astra teaching Opus to see: weight, type, colour, space, composition, pictures. Each with an exercise, before and after |
| [`examples`](astra/examples/) | Six of Astra's jobs, with code and screenshots |
| [`tools/squint.mjs`](tools/squint.mjs) | Shows a screen as somebody sees it who squints, and weighs its parts |
| [`decisions.md`](decisions.md) | Every decision about the guide, and why |

## Disclaimer

An independent project, not affiliated with or endorsed by OpenAI or Anthropic. The products, names and data in the examples are invented, and some pictures are AI-generated, the pencil on the cover too.

## License

[MIT](LICENSE). The fonts inside `astra/examples/` keep their own licence (SIL Open Font License), included next to them.
