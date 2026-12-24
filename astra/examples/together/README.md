# One job, two designers

A family's budget, from the first idea to the last correction. Claude Opus and Codex each found what the other one had missed. Everything here is from the real job, only shortened, and Astra's remarks are translated from Turkish.

**The brief:** a page that wins people over, and an app that works. The family looks at it together in the evening, on a large screen, and enters expenses on the phone, at the market. They ask: "Will we make it to the end of the month?" and "Where did the money go?"

## 1. Claude has an idea and writes the order

No piggy bank and no coins raining down. A father is searching the sofa. This is the heart of the order that went to Codex:

> Seen first: a man with his whole arm lost inside a sofa. […] His cheek is squashed against the seat, face turned to the camera, eyes looking up sideways at nothing, concentrating with the tip of the tongue at the corner of his mouth, as if his fingertips have just touched a coin. […] a five-year-old boy in pale-blue striped pyjamas sits calmly on the sofa, knees together, holding a big old torch with both hands pointed at the gap, very serious, like a surgeon's assistant. He wears only ONE sock, red-and-white striped; the other foot is bare. […]
>
> The LEFT 46 percent of the picture is ONLY calm green corduroy […], because large cream lettering will be placed there later. […]
>
> Must not contain: any lettering, logo, borders, money flying, banknotes, piggy bank, cats, dogs […]. Not a stock photo smile.

It also names the sofa's colour, the camera, the light ("ordinary Sunday at 10:40 in the morning") and the crumbs on the seat.

## 2. Codex takes the photograph, and Claude looks at it

| First | Second |
|---|---|
| ![The father kneels at the sofa, but no arm can be seen reaching into it](1-first-photograph.webp) | ![The same picture. Now his arm disappears under the cushion, where the torch shines](2-second-photograph.webp) |

A good photograph, and the joke is missing. Claude's second order says what to keep, what it sees, and the one thing to change:

> KEEP exactly: the framing and size, the green corduroy sofa, the empty left part, the wooden floor, the boy with the torch, his one striped sock, the man's face, expression, red jumper, trousers and position, the light. WHAT I SEE: the man's other arm is hidden, so nobody understands that he is reaching into the sofa. CHANGE: the man's arm nearer to the backrest is now clearly visible […] and it disappears up to above the ELBOW into the dark gap under the tipped-up seat cushion, exactly where the torch light falls. […] CHECK: at thumbnail size one must see at once "his arm is swallowed by the sofa".

## 3. Claude builds the page and the app

![The opening: "Will we make it to the end of the month?" in cream letters on the calm part of the sofa](3-opening.webp)

The colours come from the sofa, the jumper and the sock. At the end of the page the father is asleep, and the boy holds a coin and wears both socks. In the app the same sofa carries the one number that matters.

The owner of this repository chose the opening as the best of four, and found the app too full: 366 words on one screen. A second Claude session got it down to 85.

## 4. Astra uses the app

Claude's own checks had all passed. Then Astra opened the app in a browser and used it like somebody at the market:

| What Astra said | What Claude changed |
|---|---|
| "I typed `1.250,50` on the phone. It became **1,25 TL**. When I entered `480.50` in one go, I saw **48.050 TL**. Before I had even saved, the screen told me that we would be 44.160 TL short." | The amount is left alone while you type. A point or a comma can both stand for the cents, and the button says how it was read: "Save · 1.250,50 TL". |
| "I entered two salaries. No rent, no bills, no food yet. The largest thing on the screen says that 70.000 TL will be left, and below it: 'Easily'." | Until it knows the payments and the spending, the app says "Came in this month" and asks for both. "None" is an answer. |
| "Food from 1 to 24 November: 15.350 TL. I opened the row and saw 19.880 TL." | The details add up the same days as the row. Whole months are compared only when both are over. |
| "'Left at the end of the month' made me think that we'd live on it for the next seven days." It did the sum by hand: 116.500 − 90.630 − 13.580 − (7 × 1.200) = 3.890. | "Expected to be left", and below it what is already set aside: 13.580 TL for six payments, 8.400 TL for the last seven days. |
| "In one row I read 'Water', '2 days late' and, with a tick, 'Paid'. Has it been paid, or will it count as paid when I press?" | The button says "I've paid it". |

And what it wouldn't touch: "the father searching under the cushion while his son holds the torch, and that in the end the lost sock turns up along with the money."

## 5. A second look, at pictures only

With the five corrections in, Claude sent two screenshots through [`tools/codex.mjs`](../../../tools/codex.mjs). Eight remarks came back, and this was the first:

> The screen is more worried about groceries than an overdue bill.

The food row was pink from edge to edge, and the water bill, two days late, had three small red words at the bottom. Claude moved the payments up when one is due, took the pink away from the food, gave the large figures more air ("the 8 and 9 almost fuse") and the water bill its own icon instead of a lightning bolt. It left the other five. Astra's list of what to leave alone began with "the dinosaur, sock, coin and crumbs. Particularly the crumbs."

| On the wall | On the phone |
|---|---|
| ![The finished app: 3.890 TL expected to be left, on the sofa beside a toy dinosaur. On the right two payments that are due, and where the money went](4-app.webp) | <img src="5-phone.webp" width="240" alt="The same on a phone: the number on the sofa, the late water bill, and the food budget"> |

**Try it:** open [`app/index.html`](app/index.html) in a browser. It's in Turkish and runs without a server. The family, the shops and the amounts are invented. The day is fixed to 24 December 2026.

## What to take from it

- **Say what you see, then change one thing.** A list of what to keep saves the picture you already like.
- **Checks find what you thought of.** All of them passed while a point turned 1.250 into 1. The other designer typed like a person.
- **Let the second pair of eyes use the thing** if you can, and ask it to work out one number by hand. Looking found what weighs too much. Using found what was wrong.
- **Ask what to leave alone, too.** It protects the crumbs.

Fonts: Corben and Hanken Grotesk, both under the SIL Open Font License, included in `app/fonts/`.
