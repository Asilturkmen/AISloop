# Lesson 3: colour

## Where the first colour comes from

Astra decides first **whether the largest area is light or dark**. In an app it puts the ground and the main text side by side. Where a photo fills the opening, it starts with the part of the photo the text will stand on.

It took its own opening for the shift planner apart again to show the steps. (It says itself that it can't claim to have picked every colour with an eyedropper the first time.)

1. **A flat patch in the shadow of the door**, about 20 × 20 pixels, median `#101C11`. On something that dark it tries pale cream text and one warm accent.
2. **The bright part of the two lamps inside:** `#F1D0A0` and `#FCCD93`. The accent on the page is `#FFDB76`, a little yellower. The word in the headline and the button carry the same light.
3. **The button in itself:** `#102F24` on that yellow is 10.8 to 1.
4. **The same yellow somewhere else:** next to the pale bar at the top it has only 1.28 to 1. So the button up there is dark green. The strength of the yellow comes from the dark door beside it.

Don't pick one bright pixel. Take two or three small patches of the same material, and try the colour **on the ground where it will be used**.

## How much of it

You remember the yellow in that opening. It covers **1.65%** of the pixels. In the clinic's app the cream of the cards covers about 42% and the ground outside about 30%. (Counts of exact matches, for these two screens. They aren't quotas.)

- White is a fine start if space and a line already show where a card ends.
- Off-white is worth trying when warm things lie on it: fur, paper, wood. In the clinic it softens the step from the portrait to the list.
- Before a large area gets a colour, put the longest text and the faintest small print on it. If reading both is tiring, make it lighter.
- Plain grey is allowed. The clinic's second text colour, `#5A6861`, has a little green in it. How much? Put a real green status beside the grey and decide there.

## Several state colours on one screen

| State | Ground | Text | Contrast |
|---|---|---|---:|
| Being treated | `#DCE9F2` | `#27567A` | 6.3 |
| Arrived | `#FAE9C3` | `#74500F` | 6.0 |
| Done | `#DCEBE1` | `#1D5C4A` | 6.3 |
| Allergy | `#FAE0D6` | `#98361B` | 5.8 |

All large areas are light, all small texts are dark, and no word shouts twice as loud as another. The price: in grey, blue and green grounds are the same. As long as the word is there, that's fine. Reduce the state to a dot, and the difference is gone.

So there are **two measurements, not one**: text against its own ground, and one ground against the ground beside it. In the bakery's panel the first was good and the second wasn't: "Ended" on pink and "12 left" on yellow differed by 1.03 to 1.

## To compare, or to find?

> Decide first whether you want to compare the rows, or to find a group among them. Then choose the lightest mark that does it.

- **Compare:** states of equal weight get equal lightness. In a column with enough room, an icon and a word at the same place are enough. A pale ground behind each makes icon and word one piece from afar, and that works where the row has no other boxes.
- **Find:** the one that has to be found gets a ground, and the others lose theirs.

> How strong a mark is also depends on how many like it are around.

This guide used to say "a tinted badge in every row". That was copied from one of Astra's screens without asking why it worked there.

## The eye's order

1. **Shrink.** Name the first three coloured areas in order. Judge small repeated marks together.
2. **Turn it grey.** Are the heading, the selected row and the warning still there? Can two similar states be told apart by a word or a sign?
3. **Measure twice:** text on its ground, and ground beside ground.
4. **Simulate** protanopia, deuteranopia and tritanopia (Chrome DevTools, Rendering, "Emulate vision deficiencies"). They show which differences could disappear, not what a particular person sees.
5. **Back to normal size and colour.** If the detail you repaired now stands in front of the whole screen, go back a step.

## The exercise

*Seven statuses in a list. "3 months late" and "2 months late" must be found together at first sight, in colour and in grey. Only the colours of the statuses may change.*

![Three ways, each in colour and in grey: a ground for all seven; two in solid red; five grounds gone and two a step darker](img/3-three-ways.webp)

- **Before:** in grey, all seven are the same.
- **Solid red:** easy to find, and louder than the amounts and the blue buttons.
- **Five grounds taken away, the two late ones a step darker** (`#F7CCBF` with `#872613`). Chosen.

| Before | After, 10 out of 10 |
|---|---|
| ![Seven tinted badges](img/3-before.webp) | ![Only the two late payments have a ground](img/3-after.webp) |

![The result in grey and as somebody with deuteranopia may see it](img/3-grey-and-deuteranopia.webp)

All seven texts are between 5.4 and 6.2 to 1. The late ones' ground went from 1.22 to 1.45 against the card. What Astra liked best: the red wasn't made stronger until the five others had been made quiet. **First take away what competes. Then see how little the important one needs.**
