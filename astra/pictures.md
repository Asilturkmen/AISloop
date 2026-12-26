# Pictures

Codex makes them. Choosing, ordering, judging and placing are yours, and they decide more than the brush does.

Write the order into a text file, `pictures/opening.txt`, and send it:

```
codex exec --sandbox read-only --skip-git-repo-check < pictures/opening.txt
```

It takes one to three minutes, so give the command five, and two at the same time are fine. Without the last line Codex may take the same photograph four times over, on the user's plan. The answer is the path of the finished PNG. Copy it to `pictures/opening.png` and open it. Reference pictures go along with `-i first.png second.png`. The first and the last line of the file are always the same, [`first-picture.txt`](../first-picture.txt) is a whole one:

> Use your built-in image generation tool, not a script and not an API.
>
> […]
>
> Make exactly one picture and leave the judging to me. No lettering, logo or watermark unless the order asks for it. Don't copy or move it. Answer with nothing but the full path of the finished PNG.

If the machine has its own image skill or script, you can use that instead. If Codex answers "usage limit", it also names a time: build everything else first and order then. Pictures and references go to OpenAI, so never send real people's data or somebody's private screens. In a real product, generated people, dishes and rooms stand in for real photographs until launch. Say so.

**No Codex?** In this order:

1. The user's own photographs. Look in the project, and ask.
2. Another image tool on this machine. The orders below work anywhere.
3. Neither: this is the weakest way, so try the first two seriously. The owner judged two pages without pictures for one product, a clock dial with three rings and a shop full of enamel signs, and liked neither. If it has to be, the page is complete without pictures and doesn't look as if something were missing. **Let a working piece of the product take the picture's place**, large, and let it tell the same joke. For the football app that was the group chat itself: messages counted 10, 11, 12, 13, and the fourteenth place empty. "You have ten fingers. You need fourteen people." ([The opening](examples/same-brief/football-5-no-picture.webp), [the whole page](examples/same-brief/football-5-no-picture-whole-page.webp).) For a place it can be today's menu with its prices, or the next free dates. One strong colour does what the photograph would have done, and it can change with the story: pink while somebody is missing, green once the team is complete.

   Write the orders anyway, one text file per picture with its size (`pictures/opening.txt`), and note in `DESIGN.md` where each would go. The user can paste them into any generator later.

Never a gradient, a glow, a stock picture or a drawing of your own instead, and no empty frame with a note in it on a page that strangers see.

## Photograph or drawing?

- **Photograph** for everything people eat, touch, buy or visit. With a dinner planner and with a coffee shop, the owner preferred the photographs to good drawings. The clearest case: two designs for one booking program had the same idea without knowing of each other, two customers squeezed into one chair. The [photograph](examples/same-brief/hairdresser-1-opus-chair.webp) became the favourite, the [drawing](examples/same-brief/hairdresser-3-astra-drawing.webp) wasn't chosen.
- **Drawing** for what can't be photographed (money, errors, time): a character in the middle of a story, not a mascot that stands and smiles. Also for small pictures that repeat in a tool, like a portrait for each patient.
- Nothing, if people come for text, numbers or a map. Then the type and the rows are what you make with care.

If you want a photograph, don't hand in a drawing as the reference. The painted look stays.

## Choose a moment, not a thing

Think of the scene as three small frames and take the one in which something is about to happen or has just happened. Not a cup on a counter, but somebody opening the café door a hand's width and looking into the street.

**Software has nothing to photograph, but its customers do.** Take the trouble it ends, and let it happen to somebody: both were written down for four o'clock, so now they sit under one cape. Not the calendar, not the laptop, and not a picture that has to be the calendar: strands of hair as long as the appointments were clever, and weren't chosen.

Then take your headline word by word and ask **where the picture shows it**. "One light is missing" had eight lit windows and nobody who missed anybody. The sentence needed a neighbour with a second glass of tea.

## The order

150 to 250 words, in this sequence:

1. **Where the picture stands, its shape, and what is seen first.** An opening on a desktop is about 2.1 times as wide as high (the generator gives about 1844 × 853). A phone needs its own order, upright (about 862 × 1824), with the first picture as the reference.
2. **One moment:** who is doing what. "As if it has arrived for its shift on time and nobody has opened up yet."
3. **Where things sit,** in percent of the width and height, and how large.
4. **What stays empty, and what will lie there.** Quiet means low contrast: a hard window shadow competes with letters too.
5. **The camera:** where it stands, how high.
6. **One light, from one side, at an ordinary hour, as a clock time.**
7. **The material, by two visible traces:** a faint ring from a cup, a few thin scratches.
8. **What must not be there:** lettering, logos, borders, and the two or three things you really don't want. For sportswear, shoes and cars add "plain, no stripes": otherwise the generator dresses people in famous brands.

<details><summary>The order for the owner's favourite picture (<a href="examples/same-brief/shifts-1-opus-guided.webp">result</a>)</summary>

> Photorealistic wide editorial photograph for the opening screen of a small web page about cafe staff shifts. Straight-on frontal view of the closed roller shutter of a small neighbourhood cafe in Istanbul, very early morning. The shutter fills the ENTIRE width and almost the whole height of the frame, edge to edge: horizontal ribbed metal slats, evenly spaced, perfectly level, painted a soft powder blue, colour about #A9C6D3, matte paint, slightly sun-faded, with a few honest little scratches and scuffs near the bottom. No door frame, no walls, no sign, no window visible. Only the bottom 11 percent of the frame is a clean pale warm-grey stone pavement. In front of the shutter, on the RIGHT, centred at 77 percent of the width, stands one low traditional Turkish tea-house stool: small square wooden legs, worn honey-coloured wood, woven rush seat. On the stool sits a real black and white tuxedo street cat, upright, front paws neatly together, tail hanging down the side of the stool, one ear with a tiny nick, looking straight at the camera with a patient, slightly unimpressed expression, **as if it has arrived for its shift on time and nobody has opened up yet**. Cat and stool together are about 62 percent of the frame height, whole, uncropped. **The LEFT 58 percent of the picture is only calm plain blue shutter with low contrast between slats, even light, because large dark lettering will be placed there later.** Light: gentle low morning sun from the upper left, a soft shadow of cat and stool falling to the right. Medium format, crisp fur detail, natural colours. Must not contain: any text, graffiti, logo, padlock, people, other animals, cups, plants, collar, border, dark vignette.

</details>

### So that it doesn't look generated

An island hotel at sunset, symmetrical, every window lit, every plant in bloom, nobody there: "directly AI generated", said the owner. The same hotel at twenty past two in the haze, small and out of focus behind a passenger's hand that touches the water: chosen. ([Before](examples/same-brief/hotel-2-astra-postcard.webp), [after](examples/same-brief/hotel-2-astra-moment.webp).)

- **Cross out the praise.** Exquisite, dreamy, cinematic: each one orders a postcard.
- **Somebody is doing something,** or has just left something behind.
- **Put the camera where a person would have to climb or bend.**
- **Allow faults, by name:** a crooked shutter, salt on paint, an uneven browned crust, sauce baked onto the rim.
- **Look for stamps:** the same footprint five times, the same cook twice.

### Several pictures that belong together

Repeat the camera, the light and the ground word for word, and change only the object. For dishes or goods, order "one completely plain colour, #DDE4C6, no grain, no gradient, no vignette, no horizon", measure what came (±1 per channel is flat), and give the page the measured colour. The picture then needs no box and no fade.

**The same object on a white ground and on a blue one:** order it on flat mid grey, #8C93A0, and cut it out. On a Mac `swift tools/cutout.swift sheet.png out 3x2 van,suv,pickup,…` does that in seconds, elsewhere `rembg`. Its shadow comes from CSS. Order one for "unknown" as well: a garage's six toy cars had one under a cloth.

**One picture in an upright box and in a flat one** is two orders, the second with the first as its reference. A crop loses the ground that the words need.

**A dozen small portraits are one order:** a contact sheet of 5 × 4 squares that touch each other, "twenty unrelated snapshots people really use as their profile picture", each with its own place and light, and nobody who looks like a model. Then cut it apart. In one app two of the friends were a cat and an old car, and that made it believable.

**The first picture and the last are one order.** Same place, same camera, one thing has changed: see [`landing-pages.md`](landing-pages.md). With the phone that makes four: the wide opening first, the other three with it as the reference.

## Judge

1. **Small:** which two things do I see first?
2. **Real size:** silhouette, gaze, edges, and the shadow where the thing touches the ground.
3. **Enlarged:** eyes, fingers, repeated texture.
4. **In the page,** with text and buttons on it, on the laptop and on the phone. That's where you decide.

Keep it if the flaw misleads nobody and the page can solve it. To change it, write four things: what to **keep**, what you see, one change, how you'll check it. "Keep" is the most valuable word in a correction.

**Rework an idea once.** If it still doesn't land, drop it, however much you like it.

## Place

- **Measure the ground near the edges** and use that colour, not the one you asked for. If it isn't flat, fade the outer few percent with a `mask-image`.
- **A flat ground is invisible and still covers things.** Give the text beside it a higher `z-index`, or mask the picture's edge. Look at the first letters of headings and names at four times the size.
- **Text on a photo: check the widths in between.** A sentence that is free at 1920 and at 390 ran over somebody's arm at 1024, 1280 and 1440. Tie the height of the opening to its width, or move the crop, and look at each of them.
- **The corners count too.** A cart button at the top right lay on the guest's fingers.
- If text is hard to read, move it, crop differently or order another picture. Don't darken the photo with a gradient until it's gone.
- `object-position` isn't "where the subject is". It is the left edge of the crop divided by the width that is cut off.
- Tie the words to the picture when both have a place in it: "you" at one hand, "I" at the other, both tilted like the board between them. Nobody should have to tilt their head or search for the next word, and prices, hours and buttons stay straight.
- A part of the picture stays well inside the frame, or is cut decidedly. Almost touching looks like a mistake.
- WebP, 100 to 300 KB, with width, height and an alt text.
