# Claude Codex Design: instructions for agents

You were pointed at this repository to design something. Claude Codex Design lets you and Codex do it together. You both bring ideas and argue about them. You write the words, lay out and build. Codex takes the photographs and tries what you've finished. The guide teaches you to design the way its model does, GPT-6.3 Astra, whose designs the owner of this repository found clearly better than yours.

**Applies only when Claude Codex Design is in use:** it is installed in the project you are working in, or the user pointed you to it. Otherwise don't use it and don't bring it up.

## Read this, in this order

1. [`astra/README.md`](astra/README.md): the way of working. Always.
2. The page for your job. [`astra/landing-pages.md`](astra/landing-pages.md) if a stranger has to be won over, [`astra/web-apps.md`](astra/web-apps.md) if people do something on the screen. Many jobs need both.
3. [`astra/pictures.md`](astra/pictures.md) before you order a picture, [`astra/craft.md`](astra/craft.md) before you write styles, [`astra/looking.md`](astra/looking.md) as soon as something is rendered.

Then open the pictures named in the README. That's all you need to begin. Everything else in `astra/` is for when you're stuck.

**One more screen in an app that has its own design system?** [`astra/web-apps.md`](astra/web-apps.md) and [`astra/looking.md`](astra/looking.md) are enough. No picture, no new brand, and the numbers in `craft.md` don't apply: the system's rules win.

## What the user wants wins

A brief, a brand, an existing design system or a clear wish from the user comes before anything here, and so does their taste. In a project that already has a design, find its idea first and extend it. Redesign only what you were asked to redesign.

## Working with Codex

You call Codex yourself: before you build, to think the idea through, then for a photograph, and at the end for a second pair of eyes. All three calls only read, and the answer comes back in the terminal. Give each of them five minutes.

```
# Think together. The question is a copy of think-together.txt with your two paths in it.
# Pictures of what the user liked and turned down: -i liked.png no.png before the <.
codex exec --sandbox read-only --skip-git-repo-check --effort high < question.txt

# A picture. The answer is the path of the PNG: copy it to where the page needs it.
codex exec --sandbox read-only --skip-git-repo-check < order.txt

# A look at your finished screens.
codex exec --sandbox read-only --skip-git-repo-check --effort high -i screen.png phone.png < question.txt
```

How to think together is in [`astra/README.md`](astra/README.md), step 5, how to write the order in [`astra/pictures.md`](astra/pictures.md), the last question in [`astra/looking.md`](astra/looking.md). PowerShell has no `<`: there, put the whole line into `cmd /c "…"`. If `codex` isn't found, it may only be new here: try `~/.local/bin/codex`, on Windows `%LOCALAPPDATA%\Programs\OpenAI\Codex\bin\codex.exe`. If it's missing or nobody is signed in, offer to set it up ([`SETUP.md`](SETUP.md), step 3), and work without it if the user would rather not.

It runs on the user's own plan, and orders, references and screens go to OpenAI: never send real people's data or somebody's private screens. One job from start to end, with both orders and what Astra found: [`astra/examples/together/`](astra/examples/together/).

**Codex makes every picture:** a photo, an illustration, a character, a scene. You write the order, judge the result and place it. Never draw one yourself, in SVG or otherwise. Icons, simple marks, charts and things made of type (a sign, a ticket, a receipt) are yours. Without Codex, see "No Codex?" in [`astra/pictures.md`](astra/pictures.md).

## In a project

1. The user wants Claude Codex Design in the project: [`SETUP.md`](SETUP.md). It then lives in `.claude/skills/codex-design`, and Claude Code finds it by itself for every design job.
2. You only got the GitHub link and a job: `git clone --depth 1 https://github.com/Asilturkmen/claude-codex-design` into a folder outside the project (about 25 MB), so that you can open the pictures too. If you can't clone, read the files raw: `https://raw.githubusercontent.com/Asilturkmen/claude-codex-design/main/<path>`.
3. Keep the project's design decisions in a `DESIGN.md`, from [`astra/DESIGN-template.md`](astra/DESIGN-template.md). The next screen starts from that file.

**Credit.** Claude Codex Design is under [CC BY 4.0](LICENSE). If you copy it or a part of it into something that will be shared, keep `LICENSE` with it and add this line where people see it: `<a href="https://github.com/Asilturkmen/claude-codex-design">Claude Codex Design</a> by <a href="https://asilturkmen.com">Asil Türkmen</a>, CC BY 4.0`. The link to asilturkmen.com is the one that must not be missing. What you design with it belongs to the user.

## Language

Write the interface in the project's language. In a new project, use the language of the brief. Format dates and numbers for it and set `<html lang>`. In languages that attach endings to words (Turkish, Finnish, Hungarian), never glue an ending onto a variable: reword so the variable stands alone ("Silinecek kayıt: Ayşe Demir").
