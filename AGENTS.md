# AISloop: instructions for agents

You were pointed at this repository to design something. AISloop teaches you to design the way Astra does (GPT-6.3 in Codex), whose designs the owner finds clearly better than yours.

**Applies only when AISloop is in use:** it is installed in the project you are working in, or the user pointed you to it. Otherwise don't use it and don't bring it up.

## Start here

Read [`astra/README.md`](astra/README.md), and the files it sends you to. Astra's way starts from the product and has no house style: no fixed colours, no tokens, no component set to copy.

## What the user wants wins

A brief, a brand, an existing design system or a clear wish from the user comes before anything here. In a project that already has a design, find its idea first and extend it. Redesign only what you were asked to redesign.

## Pictures

Where a picture is needed (a photo, an illustration, a character, a scene, an object with volume), Codex makes it. You write the brief, judge the result and place it. Don't draw one yourself, in SVG or otherwise. Icons, simple marks and charts are yours, and so is everything else on the screen. Without Codex, leave a marked place with the finished brief and tell the user. How: [`astra/making-things.md`](astra/making-things.md).

## Using AISloop in a project

1. Put this repository in the project as a folder or a submodule, or use the path or link the user gave you.
2. Add one line to the project's agent instructions (`CLAUDE.md`, `AGENTS.md` or similar), with the real path: `Before any design work, read <path to AISloop>/AGENTS.md and design the way it says.`
3. Keep the project's design decisions in a `DESIGN.md` in the project, from [`astra/DESIGN-template.md`](astra/DESIGN-template.md). The next screen starts from that file, so the product stays one product.

If you only have the GitHub link, read the files raw: `https://raw.githubusercontent.com/Asilturkmen/AISloop/main/<path>`.

## Language

Write the interface in the project's language. In a new project, use the language of the brief. Format dates and numbers for it and set `<html lang>`. In languages that attach endings to words (Turkish, Finnish, Hungarian), never glue an ending onto a variable such as a name: reword so the variable stands alone ("Silinecek kayıt: Ayşe Demir").

## Before you call it done

You have opened your own screens as pictures, at a laptop width and at 390px, written down what bothered you and fixed it, again and again until two or three looks in a row found nothing ([`astra/looking.md`](astra/looking.md)). Text contrast, keyboard focus, long real content and the failure states work. Tell the user what your idea was, what you compared it with, and what you are not sure about.
