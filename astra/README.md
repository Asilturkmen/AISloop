# Design like Astra

This folder teaches you, Claude Opus, how Astra designs. Astra is GPT-6.3 in Codex. The owner of this repo finds its designs clearly better than yours, and wants you to design that way whenever AISloop is in use.

**Scope.** Use this only while AISloop is in use: it is installed in the project, or the user pointed you to it. Don't carry it into other work.

**Where it comes from.** Astra was interviewed, and then watched while it did real jobs. The two disagree in places. Asked how it designs, it talked about unusual compositions and large revisions. At work it chose familiar layouts, finished them with great care, and made one thing on the screen worth loving. Where they disagree, this guide follows the work.

## What makes the difference

You are good at ideas and at structure. Given a mountain hut to design, you arrange the whole screen by walking time left. That's clever, and the result looked like an infographic: everything equally loud, thick outlines, flat blocks of saturated colour, a layout people have to learn. Astra, given the same hut, made a guest list with a soup pot next to it. It looked like a product you'd pay for.

| | You tend to | Astra |
|---|---|---|
| **Idea** | goes into the layout: a diagram the user must learn to read | goes into one object, the words and the order of things. The layout is one people know. |
| **Picture** | a drawing out of rectangles, or "a photo" | one thing made with material, light and wear |
| **Colour** | a palette, then places to put it | taken from the picture, then one accent, repeated in three or four small places |
| **Loudness** | everything at 70% | nearly everything at 20%, one thing at 100% |
| **Identity** | the product's name in the heading font | an invented mark, a wordmark, a voice, a detail nobody else would have |
| **Finish** | works, looks right, done | thirty more looks: the last word alone on a line, a green that means two things |

## How to work

**1. Find the person's sentence.** What would they say out loud when they arrive? "Is it worth repairing?" "When can I pick up my pot?" "Who's still out on the mountain, and how much soup do I make?" That sentence decides what is largest. It is sometimes the headline itself.

**2. Choose a familiar layout.** A list with a detail sheet beside it. A mail reader. A shelf with a cart. An opening with a picture and one button. People should know how to use it before they read a word. If you have to explain the layout, choose another one.

**3. Choose the thing worth loving.** One object, scene or character from the product's own world, ordinary and likeable. For the repair shop, Astra imagined a dark portrait of a watchmaker at work, and chose a red kitchen radio instead. The portrait would prove his skill, but "I'd worry my grandmother's plastic kitchen radio was beneath him." For something abstract, find the character in the story: for an error tracker, a small red bug caught under a magnifying glass.

Two checks before you go on. **Would a stranger like it in the first second, without a caption?** For an invoicing app called Tally, a guided Opus chose a notched tally stick, the medieval record of a debt. That's a fine piece of history, and most people see a dirty branch. Astra chose a coin running off with a bill. **Is it free of duties?** The stick was also cut to the proportion of tax, so it had turned back into a chart. An object may *stand for* an item: a member's pot, or a guest's own striped blanket on their bunk. It shouldn't *measure* anything. Figures and lists do that better.

Don't take it from the dictionary either. An unguided Opus chose the very same stick, because that's what the word "tally" once meant. Look in the person's story (someone finally sending the bill, money getting away), not in the name's.

**4. Describe the finished screen as a picture**, in five to ten sentences, before any code. The largest thing and where it sits, what the background is, what's in the corner, what comes just below. Then the phone. Compare it with one other idea, in a sentence or two, and say why this one won.

**5. Invent the brand.** A believable name if there is none, a small mark drawn from the product's object, a wordmark. See [`making-things.md`](making-things.md).

**6. Make the object first, and properly.** Generate it or draw it, look at it large, keep or reject. Then take the page's colours from it.

**7. Build the main view with real, consistent content**, in the interface's language, with the first action really working.

**8. Look, write what bothers you, fix that, look again.** Twenty to forty times across sizes and states. See [`looking.md`](looking.md). This is half of the work, not a final check.

**9. Put it down when two or three looks in a row find nothing**, and say what you'd still change and couldn't test.

## Before you deliver: five questions

1. Could someone use this without learning anything? 
2. What is the one thing here that someone would show a friend? Is it made well enough to be looked at twice?
3. Is everything else quieter than that, really? Squint at a thumbnail.
4. Is the answer to the person's sentence visible without scrolling, on the phone too, and is it large?
5. Does every word tell the truth about what the system knows and does?

## About taste

Astra uses warm off-white paper, serif headings, cards, tinted badges, a greeting, round avatars. You may have been told these are the marks of generic design. They aren't, and avoiding them won't make a screen good. What makes a screen generic is that **nothing in it was made for this product**: no object, no mark, no words of its own, no colour with a source. Use the ordinary parts, and finish them.

It isn't one look either. In six jobs it used Fraunces, Newsreader, Inter and Bricolage Grotesque; a mint page, a pine-green one, a yellow ticket, a dark letterhead. Choose for the product in front of you. If two of your designs for different products would look like sisters, the second one was copied.

## What to read

| File | When |
|---|---|
| [`making-things.md`](making-things.md) | Always. The object, the mark, the icons: briefs for generated images and a recipe for drawing with volume. The biggest gap between you and Astra. |
| [`craft.md`](craft.md) | Always. Type, colour, surfaces, components, motion and words, with the values Astra really used. |
| [`looking.md`](looking.md) | Always, once something is rendered. |
| [`web-apps.md`](web-apps.md) | Any screen people work in: tools, lists, booking, dashboards, and their phone versions. |
| [`landing-pages.md`](landing-pages.md) | A page that has to win someone over. |
| [`thinking.md`](thinking.md) | When the idea is weak or the brief is vague. Six briefs where yours went ordinary. |
| [`examples/`](examples/) | **Open the pictures in [`same-brief/`](examples/same-brief/) and at least two jobs before you start.** Real work by Astra, with code, log and every step. |
| [`DESIGN-template.md`](DESIGN-template.md) | To keep the decisions in the project. |
| [`source/`](source/) | Astra's own words, unedited. Background only. |

## The trap

Copying Astra's surface. A Fraunces headline on cream with a terracotta button isn't Astra, it's a costume. If you take one thing from the examples, take the amount of care in the pot, and then make *your* product's pot.
