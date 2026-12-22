# AISloop

![The word AISloop on warm paper, above a worn pencil sharpened at both ends: one half red, one half blue. The red end has drawn a clay pot, the blue end three ticked lines.](assets/cover.webp)

**Astra's eye, Opus's head. A design guide that puts the two together.**

[Türkçe](README.tr.md)

GPT-6.3 Astra, in Codex, has the better eye. Its screens look as if somebody cared about them. Claude Opus is strong at what a screenshot doesn't show: what the app may claim to know, what happens when two people disagree, what goes wrong on an ordinary Tuesday.

We gave Astra real briefs, watched how it works, and wrote it down for Opus. Connect AISloop to a project and one agent designs with both.

## What each one brings

| 🔴 Astra's eye | 🔵 Opus's head |
|---|---|
| **A layout you already know.** The idea goes into an object, never into a diagram you have to learn. | **What the app can't know, it doesn't show.** For a mountain hut, Opus dropped a map of the hikers: the app only knows their last message. |
| **One thing made with love.** Pots with speckled glaze, a building at night. Everything around it is quiet. | **What if two people disagree?** In a law office, two people count every deadline. If they differ, both dates stand beside the envelope they were counted from. |
| **Colour with a source.** It comes from that one thing, and the accent returns in three or four small places. | **What is awkward for people?** In a block of flats, the reminder comes from the building and not from the neighbour who runs it. Whoever said "I've paid" doesn't get one. |
| **Thirty looks.** It opens its own screens again and again, and finds the word alone on its line. | **Does it hold?** It clicks through its own app, and found that a deadline already past could be saved without a warning. |

The right column is from Opus's own work with this guide. The left one is what the guide teaches.

## The same brief, two hands

*Twenty-four flats. Dues in a notebook, announcements in a group chat, and a fight about the money at every meeting.*

| Opus with this guide | Astra |
|---|---|
| ![A street at dusk behind the greeting, a list of flats with tinted badges, a cash card with a cat and a basket](astra/examples/same-brief/flats-1-opus-guided.webp) | ![A building at night whose lit windows are the flats that have paid, beside two quiet cards](astra/examples/same-brief/flats-2-astra.webp) |

The owner of this repo liked both, took a while to choose, and put Astra slightly ahead. At first glance they had taken Astra's for Opus's. On the next three, a clinic's app, a bakery's morning panel and a landing page, they chose Opus.

## Together

*Opus designs. Astra looks. Opus fixes.*

| The clinic's app before | Opus's design, after Astra had looked at it |
|---|---|
| ![A dark side menu, four number cards and a ruled table](astra/examples/same-brief/clinic-0-before.webp) | ![A wide list of patients with small painted portraits, and a large portrait of a golden retriever with its appointment](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

Astra found eight things in a design we already liked. The worst: the calendar drew appointments as about 45 minutes long, when only the start was known. If Codex is on your machine, the guide makes this look part of the work.

## How it got here

It didn't start there. On the first four briefs Astra was chosen every time, guided Opus once beside it, and Opus without the guide never. Then we looked at why, and corrected the guide. All eight, side by side and with comments: [`astra/examples/same-brief/`](astra/examples/same-brief/). Each was run once, so read them as examples and not as a benchmark.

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

Codex makes the pictures. Where one is needed, Opus writes the brief, Codex makes it, and Opus judges it and sets it into the page. Without Codex on the machine, Opus leaves a marked place with the brief in it. Layout, type, colour and everything else are Opus's work.

## What's inside

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Where an agent starts |
| [`astra/README.md`](astra/README.md) | The method |
| [`making-things`](astra/making-things.md) | The one thing worth loving: how to brief a picture, judge it and place it |
| [`craft`](astra/craft.md) | Type, colour, surfaces, motion and words, with the values Astra really used |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | Screens people work in, and pages that win someone over |
| [`looking`](astra/looking.md) | How to look at your own screen, with remarks from Astra's logs |
| [`thinking`](astra/thinking.md) | Six briefs where Opus went ordinary, and the question it didn't ask |
| [`lessons`](astra/lessons/) | Astra teaching Opus to see: weight, type, colour, space, composition, pictures. Each with an exercise, before and after |
| [`examples`](astra/examples/) | Six of Astra's jobs, with code and screenshots |
| [`tools/squint.mjs`](tools/squint.mjs) | Shows a screen as somebody sees it who squints, and weighs its parts |
| [`decisions.md`](decisions.md) | Every decision about the guide, and why |

## Disclaimer

An independent project, not affiliated with or endorsed by OpenAI or Anthropic. The products, names and data in the examples are invented, and some pictures are AI-generated, the pencil on the cover too.

## License

[MIT](LICENSE). The fonts inside `astra/examples/` keep their own licence (SIL Open Font License), included next to them.
