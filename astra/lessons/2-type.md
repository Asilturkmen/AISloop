# Lesson 2: type

## Choosing a face

Astra is honest about this: it can start with the first name that comes to mind, and it doesn't compare six faces on every job. **When it isn't sure, it sets the same real line in each of them, side by side**, at the size it will really have.

For the law office it set "Bilirkişi raporuna itiraz" at 14px, weight 650, and measured:

| Face | Width of the line |
|---|---:|
| Besley | 179px |
| Public Sans | 150px |
| DM Sans | 151px |
| Figtree | 142px |

In Besley, the feet of the upright strokes in "Bilirkişi" run together at that size. The same Besley at 19.5px turns the foot of a "2" into a signature. So: dates in Besley, rows in Public Sans. One face can be right for the large figures and wrong for the list.

**Three tests for Turkish** (make your own for another language, with its difficult letters):

- "İki iş, Iğdır, Şişli": is the dot of `İ` there, can you tell `ı` from `i`, and does the mark on `ğ` survive at small size?
- "Ödeme", "Üçüncü", "Çarşamba" on two lines: do the tails of `ş` and `Ç` come near the dots of `Ö` and `Ü` below?
- "11, 88, 22, 31, 4": is a 1 different from an `l`, are both counters of the 8 open, do one and two digits stand in the same place?

If a single letter looks odd, check which font really drew it. A missing subset is filled in silently from another face. (It happened to Astra in this very lesson: an `ı` came from Times.) In Chrome: DevTools, Computed, "Rendered Fonts".

## Size, weight, colour, spacing: which one to change

Astra starts a screen of this density with four steps. These are first tries, not a system:

| Job | Size / line height | Weight |
|---|---:|---:|
| Page title | 34 / 41 | 600 |
| Section heading | 18 / 24 | 650 |
| Main thing in a row | 15 / 20 | 600 |
| Explanation | 13 / 18 | 400–500 |

| What you notice | What to change |
|---|---|
| You can't find where a section begins | The heading's size, or its colour (see below) |
| Of two words in one row, one must be read first | Its weight. Leave the size alone. |
| The explanation competes with the main thing | Its colour, a little lighter. If you lean in to read it, you went too far. |
| Two lines seem about to touch | Line height, by 2px. Look at the space between letters separately. |

Leave the spacing between letters alone in running text. On the two-line title in Besley at 34px, Astra compared 0, −0.02em and −0.045em and chose the middle one: the big words came together, and at −0.045em the thin strokes in "birini kimse" began to crowd. It wouldn't carry that tightness into a 14px list.

**Many equal numbers are heavy together.** In the bakery's panel the 24 quantities were set larger (17px high) than the totals they add up to (12px). Making the total bigger wouldn't have been the first step. Taking all 24 down one notch does more for the whole.

## The eye's order

1. **Shrink.** At a size where you can't read, name the three darkest places. Is a whole column a dark wall?
2. **Back to full size.** Find only the section headings, within two seconds. If you started reading rows to find one, it isn't separate enough.
3. **Take the hardest line.** The longest name, the most crowded word, the widest number. Try those first.
4. **Change one thing.** First only the size, then only the weight, then the colour. See which one solved it.
5. **Enlarge twice.** Dots, tails, gaps, the axis of the figures. Then decide at normal size.

## The exercise

*Make the four sections of the clinic's list visible, by type alone. Typeface, texts, positions, lines and pictures stay.*

![Four versions side by side: 13px muted, 18px muted, 16px in ink, 17px in green](img/2-one-change-at-a-time.webp)

Changing one thing at a time showed what the matter was:

- **Only the size:** even at 18px the headings stayed behind. They weren't too small, they were too pale.
- **Only the colour:** in ink they came forward, and turned into the same voice as the times (10:15, 09:45) that stand on the same left edge.
- **17px, 650, −0.012em, in the brand's dark green `#0B5E58`.** Darker than the page, lighter than the times, and not the colour of the names.

| Before | After, 10 out of 10 |
|---|---|
| ![Section headings smaller and paler than the animals' names](img/2-before.webp) | ![Four green headings that can be found at once](img/2-after.webp) |

Weighed at a quarter of the size, the headings went from 7.5 to 12.7. The names are at 10.7, the times at 12.2. No row moved: the line height stayed at 15px, and every top edge was compared before and after.

Astra itself would have used `#193D36`, and changed its mind when it saw both: next to the times' `#17302B` that's a difference of only 1.18 to 1. The green makes 1.85 to 1, and stays apart even in grey. It had compared the heading with the name below it, and not with the time that stands on the same edge eight times. **Compare a colour with everything on its line, down and across.**

Does green look like a link? The links on that screen are the same green *and underlined*. The headings have space above, a count beside them and the same place in every group. That's what makes them headings.
