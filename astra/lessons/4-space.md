# Lesson 4: space and alignment

## Which lines come first

Astra rebuilt its mountain hut screen (1440px wide) in this order:

1. **The outer edges.** 80px on both sides, so the first two lines are at 80 and 1360, with 1280px between them.
2. **The part that can stretch least.** Here the plan of the beds: a room's name 48px, eight beds of about 37px, gaps of 7px, 24px padding at each side. That makes a card of about 450px.
3. **What's left is divided.** 806px for the guest list, 24px between the two.

It also tried twelve equal columns with four for the plan. The card became 411px wide and the beds went from 37 to 32px while staying 40px high: all narrow and tall. "I use a ready-made grid to begin with. If the proportion of eight small shapes inside gives me a better measure, I fit the grid to them."

**On the left there are three starting lines, each with its own job:**

| Line | What starts there |
|---|---|
| 80 | the outside: logo, date, weather, the edge of the list |
| 107 | inside the card: heading, tabs, column heading, the round initials |
| 154 | inside a row: the names |

With everything on one line you couldn't tell what is inside what. With a fourth or fifth line nearby, it looks careless. **What does the same job comes back to the same line, every time.**

## Where the space goes

Ask of two neighbours: do I want to read these in one glance?

| Neighbours, measured in that screen | Space |
|---|---:|
| Clock icon and 19:00 | 5 |
| Initials and name | 11 |
| Above and below the initials in a row | 16 each |
| The two cards on the right | 20 |
| The main columns | 24 |
| The panorama and the cards below it | 28 |

There's no fixed multiplier. The padding inside a card (24) is even larger than the gap between two cards (20): their outlines already separate them, and the heading shouldn't stick to its frame.

For a row, take the tallest part (initials, 36px) and add the same above and below. Then **keep that rhythm exactly**. The distance changes only where a new section begins.

**When a place needs space, look first for a place nearby that has too much.** Under the headline of the invoicing app the box left 20px, but the tails of two y's left only 11px to be seen, and below the paragraph there was more than enough. Moved from 20 / 36 to 32 / 24, the total stayed the same, nothing below shifted, and headline and paragraph read together. At 40 / 16 the paragraph began to belong to the picture under it.

## Measure what's seen, not the box

- **A large figure and a small word** ("20 kişilik") meet at the baseline. Centred by their boxes, the small word floated 10px up.
- **Round next to straight:** a circle touches its line at one point, and an M starts a pixel late. At normal size that looks right. Don't correct one pixel. If an icon really looks indented, look for transparent space inside its own box first.
- **Tails and dots** (y, g, ş, Ö) are where a comfortable gap turns out to be tight.

## The eye's order

1. **Shrink**, and see where the edges of the large rectangles begin and end.
2. **Follow two or three vertical lines** down the page at full size. Does text of the same rank slip left or right? In the bakery's panel everything started at 76px, and the card at the bottom at 68.
3. **Cover one row.** Is it still clear to which group the parts above and below belong?
4. **Go close to the tightest place** and measure the visible shape and the box separately.
5. **Try one distance in both directions,** a little less and a little more. Decide with the whole screen at normal size.

## The exercise

*Three section headings should belong a little more to the patient below them. Share out the space above and below each heading differently. Nothing else moves.*

Measured from the letters, a heading stood 13.8px under the line and 16.3px above the first picture: **nearer to what it doesn't belong to.** The heading was moved down by 3, 4, 5, 6 and 7px and looked at each time.

![The headings at 0, 4, 5 and 6 pixels further down](img/4-heading-moved.webp)

- At 3 you hardly notice. At 7 the tail of the y in "bekliyor" is 5.8px from the cat.
- **5 was chosen:** 18.8 above, 11.3 below, and 7.8px under the y.
- Row positions, lines and the lower edge of the card were compared with the version before. All the same.

![The list with the headings nearer to their rows](img/4-after.webp)

10 out of 10. Astra had tried 4px itself and found 5 comfortable too. What it liked best was how the limit was found: by checking **one letter in the longest word**.

It also tried the same move on the first heading, "Klinikte", and left that one where it was. Nothing stands above it, so it doesn't have to be kept apart from anything. **Two spaces that don't do the same job may differ.**
