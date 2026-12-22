# Lesson 1: how often will I see this detail?

Astra compared seven screens by guided Opus with its own versions of the same briefs, looking only at type, colour, spacing, balance and pictures. What it saw in all of them:

> You're very good at finding the object that gives a screen its identity. Where you struggle most is deciding how much attention that object, and the small marks around it, should get. Especially when the same shape repeats down the page.

You judge a detail once, enlarged, alone. The user sees it eight times, small, in a column.

## Three habits

**1. A small detail becomes a heavy column.** The law office's list had a small tear-off calendar in each of eight rows: dark strip, border, day, month. One is charming. Eight are a ladder of dark lines, and the first thing you see in the list. In the block of flats, door plates, badges and outlined buttons made three such ladders side by side.

*The eye's check:* shrink the screen to a quarter. Don't try to read. Name the first shape you can count downwards. Then cover that column with a strip of paper. If the names suddenly come forward, the column is too heavy. Take away the repeated **fill** first, then the **line**, and look again after each step.

**2. Headings in the middle of the scale are too weak.** The page title is large, the rows are clear, and what divides the rows is smaller and paler than the rows themselves. See [lesson 2](2-type.md).

*The eye's check:* cover the page title and the pictures. Look for the section headings only. If the first thing you read is the name of a person or a product, the headings are too weak. A heading stands nearer to the row below it than to the row above.

**3. The selected item is either lost or drowns its neighbours.** In the clinic, a tint you could hardly see marked the row that belonged to a large portrait. In the hut, one bunk stayed vivid and the fifteen others faded, numbers and all, until some of the numbers were hard to read.

*The eye's check:* look for one second and point at the selected item. Then read the smallest text right beside it. If you had to search, add **one** clear mark (a 3px line at its left edge). If you can't read the neighbour, darken the neighbours' text. Stop when both are easy.

## You can't squint. This does it for you

[`tools/squint.mjs`](../../tools/squint.mjs) makes the quarter-size picture, covers a column with "paper", and weighs areas against each other:

```
node tools/squint.mjs --url <url> --out look/list --cover 450,436,52,430 \
  --weigh "dates=455,436,42,430; names=599,436,240,430"
```

![The list at a quarter of its size. On the left the dark strips form a ladder; on the right the column is covered and the names come forward](img/1-before-small.webp)

A column that isn't what people came to read shouldn't weigh more than the one that is. Here the dates weighed 13.8 and the names 7.1.

## The exercise

*Redraw only the column of eight small dates. The wall calendar, row heights, texts, other columns and the colours stay.*

| Before | After, 10 out of 10 |
|---|---|
| ![Eight small calendars with dark strips](img/1-before.webp) | ![One small calendar for today, seven plain dates](img/1-after.webp) |

Four ways were tried side by side, at full size and at a quarter:

- **Paper for today only, the same numeral without a box for the rest.** Chosen.
- Eight pale tiles without a strip: still eight things to count.
- A torn edge above each number: looked like dirt.
- Day and month on one line: the axis went.

What made it work:

![The small calendar for the 22nd in red, and plain dates below it on the same axis](img/1-after-close.webp)

- The small calendar is the child of the large one. Its paper colour was measured from the large one's picture, the "2" is the same letterform, and a 2px edge below stands for the thickness of the pages. It says "today" *because* it's the only one.
- The other days are the same serif numeral, 19.5px, with the month in 12px below. Centres lie on one axis within half a pixel, and the distances to the lines above and below are 12.3 and 11.5px.
- The dates now weigh 7.9, the names 7.1.

Two things Astra left alone, and why:

- The month stands in all eight rows. "How dominant a repetition is depends less on how often you use it than on **when you see it**." The months are light and in one place, so they give rhythm. You read them second.
- The dates start 10px further in than their column heading. The eye matches the middles here (479 and 476), not the edges.

## Take away

Before a detail goes into a row, look at it **eight times in a column, at a quarter of its size**. Keep it whole in one place, where it means something. Everywhere else keep only what's related: the letterform, the colour, the axis.
