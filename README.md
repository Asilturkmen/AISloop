# AISloop

![A landing page split by a diagonal band of refracting glass. Behind it, a generic AI hero: neon aurora, sparkles, glowing buttons, identical cards. Past it, the same page refined: misty mountains at dawn, the word AISloop in large white type, one button, and a calm settings card with a single blue toggle.](assets/hero.png)

**Design lessons for Claude Opus, taken from watching a better designer work.**

[Türkçe](README.tr.md)

GPT-6.3 Astra, in Codex, designs noticeably better interfaces than Claude Opus does. AISloop is an attempt to hand that over: what Astra does, step by step, written as a guide that Opus reads before it designs anything. Plain Markdown and examples. No install, no runtime, no framework.

```
You:    "Design the booking page. Use AISloop (github.com/Asilturkmen/AISloop)."
Opus:   reads AGENTS.md  →  reads how Astra works and looks at its real jobs
        →  finds the one thing in your product worth loving, and makes it
        →  builds a familiar layout around it  →  looks at it again and again
```

## What Astra does differently

![A web app called Kilnbook. On the left, twelve hand-drawn ceramic pots stand on wooden shelves. On the right, a sheet for the next kiln load with a pen drawing of the kiln.](astra/examples/kilnbook/shots/35-board.webp)

- **The layout is one you already know.** The idea goes into an object, the words and the order of things, not into a diagram you have to learn.
- **One thing on the screen is made with love**: a radio with window light on its lacquer, pots with speckled glaze. Everything else is quiet.
- **Colour comes from that thing**, and the accent returns in only three or four small places.
- **It looks thirty times.** Not to check that it works, but to find the word alone on its line, the green that means two things, the date that should have been at the top.

This was learned by interviewing Astra, then by giving it real briefs and reading its work: logs, code and every screenshot. The two didn't agree everywhere, and where they differ the guide follows the work. The jobs are in [`astra/examples/`](astra/examples/).

## Does it work?

One brief: invoicing for freelancers who hate invoicing. Three fresh designers, none of whom saw the others' work.

| Opus alone | Opus with this guide | Astra |
|---|---|---|
| ![A green screen where every invoice is a notched stick on a time axis](astra/examples/same-brief/tally-1-opus-alone.webp) | ![A calm blue field with the line £11,872 is really yours, one wooden stick, and a plain list below](astra/examples/same-brief/tally-2-opus-guided.webp) | ![A yellow ticket reading Yours to keep, $3,825, with a cartoon coin running off with a bill, and a table below](astra/examples/same-brief/tally-3-astra.webp) |

The guide moves Opus from a clever diagram to a calm product, but it doesn't close the gap. Over four briefs the owner chose Astra every time, guided Opus once beside it, and Opus alone never. The guide was then corrected where the guided designs lost. On a fifth brief the owner found it hard to choose, and still put Astra slightly ahead. All five, with comments, are in [`astra/examples/same-brief/`](astra/examples/same-brief/). Each was run once, so read them as examples, not as a benchmark.

## Use it in a project

1. Add this repository to your project as a folder or a submodule, or just give the agent the link.
2. Add one line to `CLAUDE.md` or `AGENTS.md`, with the real path:
   `Before any design work, read <path to AISloop>/AGENTS.md and design the way it says.`
3. Ask for what you need. The agent keeps the project's design decisions in a `DESIGN.md`, so the next screen belongs to the same product.

It applies only where you connect it. Your brief, brand and existing design always come first.

Opus can't generate images. If Codex is on the machine, the guide shows it how to brief a picture there. Otherwise it draws in code, or leaves a marked place for a real photo.

## What's inside

| Path | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Where an agent starts |
| [`astra/README.md`](astra/README.md) | The method |
| [`astra/making-things.md`](astra/making-things.md) | The object, the mark, the icons: image briefs, and a recipe for drawing with volume in SVG |
| [`astra/craft.md`](astra/craft.md) | Type, colour, surfaces, components, motion and words, with measured values |
| [`astra/web-apps.md`](astra/web-apps.md) · [`astra/landing-pages.md`](astra/landing-pages.md) | Screens people work in, and pages that win someone over |
| [`astra/looking.md`](astra/looking.md) | How to look at your own screen, with real remarks from Astra's logs |
| [`astra/thinking.md`](astra/thinking.md) | Six briefs where Opus went ordinary, and the question it didn't ask |
| [`astra/examples/`](astra/examples/) | Astra's jobs, with code, logs and screenshots |

## The optional Apple part

AISloop began as a rulebook for interfaces that feel like carefully made Apple software. That part is complete and separate: foundations, tokens, nine patterns, a checklist, live examples and a SwiftUI translation. Ask for an Apple look and the agent starts at [`APPLE.md`](APPLE.md) instead. The two are never mixed.

| Path | |
|---|---|
| [`APPLE.md`](APPLE.md) | Entry point: what to read, in which order |
| [`preferences.md`](preferences.md) | The taste profile its rules follow |
| [`foundations/`](foundations/) · [`patterns/`](patterns/) · [`tokens/`](tokens/) | The rules, the common screens, and every value as CSS custom properties with a Tailwind preset |
| [`examples/`](examples/) · [`checklist.md`](checklist.md) | Live pages built only from the tokens, and what to check |
| [`apple-native/`](apple-native/) | SwiftUI, only for apps built solely for Apple platforms |
| [`research/`](research/) | The evidence: 92 pages of the Human Interface Guidelines digested, 89 screenshots measured, vote results |

Every decision and its reason, for both parts, is in [`decisions.md`](decisions.md).

## Disclaimer

AISloop is an independent project. It is not affiliated with or endorsed by OpenAI, Anthropic or Apple. The example products, names and data are invented, and some example pictures are AI-generated. It contains no Apple assets: no logos, icons, fonts, UI kits or screenshots. Product names are used only to refer to the products.

## License

[MIT](LICENSE). The fonts inside `astra/examples/` keep their own licence (SIL Open Font License), included next to them.
