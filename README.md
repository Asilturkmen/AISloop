# Claude Codex Design

![Two AIs, one pencil. Claude and Codex design web pages and apps together. An old pencil, sharpened at both ends, one half red and marked Codex, one half blue and marked Claude, lies across three finished designs.](assets/cover.webp)

## Set it up

Open [Claude Code](https://claude.com/claude-code) in your project, copy this and paste it:

```text
Set up Claude Codex Design in this project:
https://github.com/Asilturkmen/claude-codex-design
Download it and follow its SETUP.md.
Install Codex from chatgpt.com/codex.
```

Claude does the rest. You only sign in to ChatGPT. Then say what you want: **"Design the booking page."**

<sub>You need a paid plan for each: Claude (Pro or higher) and ChatGPT (Plus or higher).</sub>

## What it does

**Claude Codex Design connects Claude and Codex, so that they design your web apps and websites together, each with what it does best.** Both bring ideas and argue about them. Claude writes the words and builds. Codex takes the photographs and tries out the result. Then each one corrects the other's work. You only say what you need, in Claude Code.

[How they work together](#how-they-work-together) · [Questions](#questions) · [Türkçe](README.tr.md) · Made by [Asil Türkmen](https://asilturkmen.com)

## From this to this

| Before | After |
|---|---|
| ![A garage's panel: dark side menu, four coloured number cards, a bar chart and a striped table](astra/examples/same-brief/garage-0-before.webp) | ![The same garage: the cars by urgency, a small picture of each, and "Not ready" in large letters on a photograph of a mechanic under the bonnet of a blue car](astra/examples/same-brief/garage-5-finished.webp) |
| ![A vet's dashboard: dark side menu, four number cards, a ruled table with a drop-down in every row](astra/examples/same-brief/clinic-0-before.webp) | ![The same clinic: today's patients with a small portrait each, and a large golden retriever with its appointment](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

The garage's customers call and ask "Is my car ready?", so that is now the largest thing on the screen. All 31 functions of the old panel are still there, and it opens the old records.

## How they work together

![Six steps. Claude writes the order for a photograph: a man with his whole arm lost inside a sofa. Codex takes it, and Claude asks: where's his arm? Codex takes it again. Claude builds the page. Codex tries it out: I typed 1.250,50, and the app shows 1,25. Claude fixes it.](assets/how.webp)

One real job, a family's budget. Claude saw what was wrong with the photograph: nobody could tell that the father was reaching into the sofa. Codex saw what was wrong with the app: it turned 1.250,50 into 1,25. Each had missed it in its own work. [The whole job](astra/examples/together/), with the orders, every remark and the app itself.

| 🔵 Claude (Opus) | 🔴 Codex (GPT-6.3 Astra) |
|---|---|
| Writes down its ideas before it builds | Writes its own, then says which of Claude's to drop, and why |
| Finds the one sentence, orders the picture | Takes the photograph, from Claude's order |
| Sends the photograph back when the story is missing | Looks at the finished screens and says what is too loud |
| Lays out, writes and builds the page and the app | Uses the app like a person and finds what the tests didn't |

Before it starts, Claude reads what Astra taught it. We watched Astra design, round after round, and wrote down how it chooses, weighs and looks: that is [the guide](astra/README.md).

## Nine opening pages

![Nine opening pages: a cat waiting in front of a closed blue shutter, a visitor whose toe looks out of the sock, a tea man in goal, a lady wiping a copper pan with bread, a cat asleep on a coffee sack, a father with his arm in the sofa, somebody at the door with far too much shopping, a cook lifting the last ladle, three players begging an old man](assets/wall.webp)

Claude designed all nine with this guide, and Codex took the photographs. The pages are in Turkish. From left to right:

<sub>"Who's opening tomorrow?" · "Any slippers?" · "The tea man's in goal again." · "Dipping your bread is nothing to be ashamed of." · "Our coffee rests for three days." · "Will we make it to the end of the month?" · "I'd only gone out for bread." · "Whoever comes last gets rice." · "We're one short."</sub>

## Questions

### Do I need both Claude and Codex?

For pages like the ones above, yes. Nearly all of them live from a photograph, and Claude can't take one. With Claude alone the guide still works: Claude asks for your own photographs, or uses another image tool. If there is neither, it builds a page that is complete without pictures and leaves you the finished orders. That is the weakest way. We tried it twice, and neither page was liked.

### What does the setup change on my computer?

It puts Claude Codex Design into your project, in `.claude/skills/codex-design`, and keeps it out of your git. If you don't have the Codex CLI, it installs that too. It works only in this project. To update, paste the message again. To remove it, delete the folder.

### What does it cost?

Claude Codex Design is free. It runs on your own Claude and Codex plans. On three jobs, each done with the guide and without it, Claude wrote 23 to 56% more tokens, and one job took 10 to 22 minutes. One photograph took about 2% of the five-hour limit of a ChatGPT Plus plan.

### Which models does it work with?

It is written for Claude Opus, and tested with Opus 5.6 in Claude Code and GPT-6.3 Astra in Codex. We haven't tested others properly.

### What if I already have a design system?

Then it wins. For one more screen in your app, Claude keeps to your components, colours and rules. The guide is made for what needs a face: a new product, a landing page, a tool that looks like every other tool.

### What if I don't share your taste?

One person judged every round, so some of the guide is that person's taste. Say what you like and what you don't. Claude writes it into your project's `DESIGN.md` in your own words, and from then on it outweighs the guide.

### How is it different from other design skills for Claude?

Many are a catalogue of styles, palettes and fonts to choose from. Claude Codex Design is a way of working, learnt from another model by comparing real designs, and it brings that model along: for the photographs, and for a second pair of eyes.

### What is sent to OpenAI?

The orders for photographs, reference pictures and the screens that Claude shows to Codex. The guide forbids sending real people's data or private screens.

## How it was tested

Every round has one brief, separate sessions that know nothing of each other, hidden names, and one person who picks. On the first four briefs Astra was chosen every time, and Claude without the guide never. We looked at why, and wrote it down. Since then Claude with nothing but the guide has entered six rounds and was among the chosen in five: a football app, a family budget, a garage, a sock shop and a booking program for hairdressers. In the last one it was the favourite, ahead of Astra. In all five Codex took the photographs. In the one it lost there was no image tool.

Each design was made once and judged by one person, so read them as examples and not as a benchmark. [All of them, side by side](astra/examples/same-brief/), with what was chosen and what wasn't.

## What's inside

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Where Claude starts |
| [`SETUP.md`](SETUP.md) | What Claude does when you paste the message |
| [`astra/README.md`](astra/README.md) | The method |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | Screens people work in, and pages that win someone over |
| [`pictures`](astra/pictures.md) · [`craft`](astra/craft.md) · [`looking`](astra/looking.md) | How to order and judge a picture; type, colour, surfaces and words; how to look at your own screen |
| [`lessons`](astra/lessons/) | Astra teaching Claude to see: six exercises, before and after |
| [`examples`](astra/examples/) | One job from start to end, every round side by side, and six of Astra's jobs with code |
| [`decisions.md`](decisions.md) | Why the guide is the way it is |

Claude Codex Design is young and grows with every round. If it made a page of yours better, a star helps others find it. And show us the page in an [issue](https://github.com/Asilturkmen/claude-codex-design/issues): that is how the guide learns.

## Who makes it

Made by **[Asil Türkmen](https://asilturkmen.com)**. My other projects are at [asilturkmen.com/projects](https://asilturkmen.com/projects). If Claude Codex Design made something of yours better, you can [buy me a coffee](https://buymeacoffee.com/turkmenasil).

<p>
  <a href="https://asilturkmen.com"><img src="assets/asilturkmen.svg" height="44" alt="asilturkmen.com"></a>
  &nbsp;
  <a href="https://buymeacoffee.com/turkmenasil"><img src="assets/buy-me-a-coffee.png" height="44" alt="Buy me a coffee"></a>
</p>

## Disclaimer

An independent project, not affiliated with or endorsed by Anthropic or OpenAI. The products, names and data in the examples are invented, and the photographs are AI-generated, the pencil on the cover too.

## License

© 2026 [Asil Türkmen](https://asilturkmen.com). Claude Codex Design is free to use, change and share under [CC BY 4.0](LICENSE), in commercial work too, on one condition: **whoever shares it, or a part of it, names Asil Türkmen as the author and links to [asilturkmen.com](https://asilturkmen.com).** That covers the guide, the examples, the pictures and the programs, changed or not. This line is enough:

```html
<a href="https://github.com/Asilturkmen/claude-codex-design">Claude Codex Design</a> by <a href="https://asilturkmen.com">Asil Türkmen</a>, CC BY 4.0
```

If you changed something, say so. The pages and apps you design with Claude Codex Design are yours. A small "Designed with Claude Codex Design" with the same links is welcome there.

The fonts inside `astra/examples/` keep their own licence (SIL Open Font License), included next to them.
