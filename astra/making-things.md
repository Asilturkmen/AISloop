# Making things

The clearest difference between your screens and Astra's is that Astra's contain **something lovingly made**: a red radio with window light on its lacquer, twelve pots with speckled glaze, a mountain hut printed like an old poster, a pan of soup. Everything around it is calm. Your screens tend to contain a diagram instead: thick outlines, flat fills, a house made of five rectangles.

So before the layout, ask: **what is the thing here that someone would want to pick up?** Then have it made properly.

## Who makes it

**Codex makes every picture. You don't draw one yourself.** That's the owner's rule, after many tries: your drawings don't get where Codex's do. It's about pictures only. Layout, type, colour, components and everything else on the screen are your work, and so are three things about the picture: seeing what is needed, writing the brief, and judging and placing what comes back.

| You need | Who makes it, and as what |
|---|---|
| A photograph, a painting, a print, a scene, an object with volume | Codex, as an image |
| A character or an ink drawing, sharp at every size or in the page's own colours | Codex, as an image or as SVG that it writes (Astra's coin and bug are its own hand-written SVG) |
| Many related drawings that vary with data or change when someone edits them | Codex, as code. Astra drew the pots in code because "I wanted to be able to change the finish on a member's pot without asking for the same photograph again." |
| An icon, a simple mark, a line, a chart, a pattern, motion | You, in code |
| Nothing: people come for text, numbers or a map | Then the type and the row are what you make with care |

**Photograph or drawing?** For whatever is judged by appetite or by being real (food, a room, a product, a place) take a photograph. The owner liked one layout with painted dishes, and chose another concept for its photographs of the same dishes. A drawing is right for something abstract, or for a scene that no photograph could show. An icon doesn't replace either: a third concept with a small icon for each dish wasn't chosen.

Real people, workplaces and products need real photos before launch. Use a generated one to design with, and say so. A generated picture quietly changes the details a customer is judging.

## Generated images

`codex --version` tells you if Codex is installed. If the machine has its own image skill or script, use that. If the user has a Codex session open, ask there. If there is no Codex, leave a marked spot with the finished brief in it and tell the user. Don't draw a substitute, and never fill the gap with a gradient, a glow or a stock picture.

### How Astra writes the brief

Its briefs run 150 to 250 words, and it usually keeps the first result, because the brief settles so much. **The first sentence says where the picture stands and what should be seen first. The most useful one after that names a single moment:** "as if it has arrived for its shift on time and nobody has opened up yet", "somebody has just said the dog's name". How to choose, order, judge and place, with the order for the owner's favourite picture: [lesson 6](lessons/6-pictures.md).

Then, in this order (examples shortened):

1. **Use and format, in the shape of the screen it's for.** An opening for a desktop window is about 2.1 times as wide as it's high, and the generator can do that (1844 × 853). A 3:2 picture loses a quarter of its height there. If you have the right picture in the wrong shape, hand it in and ask for the same picture "in a wider frame": say that everything in it stays, what the new part contains (calm sea, dark street, for the lettering), and where things sit in the new frame. "Studio still life photograph, landscape 3:2, for a craft repair shop." "Extremely wide panoramic illustration for the masthead of a mountain refuge, 3:1."
2. **Where things sit in the frame, with numbers.** "Hut at 74% of the width, about one sixth as wide as the image. Sun at 37% from the left. Leave the top third blank." "Fills about 83% of the width, clear air all round, whole object in frame." Say what will lie on the empty part, and on which screen.
3. **The object, by its parts and materials.** "Compact body with generous rounded corners, wide cream ribbed grille, thin brass trims, two large fluted ivory knobs."
4. **Age and use.** "Little traces of wear and scuffs, pristine but real." "Strap with slight creases of use." This is what stops it looking synthetic.
5. **Light.** "Directional daylight from a large window on the upper left, soft grounding shadow falling slightly to the right."
6. **The ground, as a hex colour, with no horizon.** "Completely plain seamless pale mint background and floor, #DCEFE8."
7. **For illustration: the meeting of two techniques and a short list of inks.** "Vintage Alpine travel poster meets Japanese woodblock. Tactile grainy silkscreen, dry-brushed shading. Dark pine green, sage, pale straw, and burnt vermilion only for the roof and the sun."
8. **What must not be there.** Lettering, logos, props, table edge, people, borders, frame.

Two full examples, as used:

> A single exquisite studio still life photograph of an actual vintage 1950s glossy poppy-red Bakelite valve radio, isolated on a completely plain solid seamless very pale pastel seafoam mint background and floor, color #DCEFE8. Landscape 3:2 composition. For a craft repair shop. The radio is a beautiful mid-century European tabletop model, compact horizontal rectangular body with generous rounded corners, warm rich true vermilion RED case, a wide cream ribbed speaker grille across upper front, gleaming thin brass trims, intricate long dark glass analogue frequency scale with tiny gold tuning lines and ivory markings, two large fluted ivory round knobs. Little traces of wear and scuffs, pristine but real, wonderful tactile quality. No brand names or added lettering. Seen in a gentle three quarter view. Camera only a little above the set. Directional natural daylight from a large window on upper left, lovely soft edged grounding shadow falling slightly to the right across the mint floor. Matte uniform light mint backdrop right into the ground with absolutely no visible horizon. Whole object completely within frame, fills about 83% of image width and 75% height, clear air all around it. No antenna, no wires, no props, no table edge, no graphics, no watermarks, no borders.

> Vintage spot illustration of a mountain refuge dinner for a small editorial page vignette. Single centered isolated group on completely plain pure WHITE background, lots of white margin. A handsome rustic round vermilion red-orange enamel cooking pot with little black handles, orange lid askew, full of steaming chunky golden lentil soup, a spoon handle sticking out, delicate grey steam. In front to the right two slices of rustic brown bread leaning on each other, a sprig of mountain herbs, on a loosely folded striped linen napkin. View from a little above to see into the pot. Style: 1950s European Alpine cookbook spot print meets Japanese woodblock still life, confident irregular ink lines, small hand-engraved details, grainy silkscreen shading, dry brushed stipple. Inks: tomato red orange, black, very dark forest green, ochre, sage, cream. Bold forms readable at small size. No text, no border, no frame.

When a product needs several pictures, repeat the camera, the light and the style wording, and change only the object and the ground colour. That's how a radio, a watch and a clock become one family.

### Look, then keep or reject

Open the picture at full size and write what you see, good and bad. "I like the little nick on the corner on the right, the reflection of the window and the fat white knobs. The tuning scale looks decidedly odd on close inspection." Keep it if the flaw won't mislead anyone. If you reject it, change the brief.

### Set it into the page so that its edge disappears

- **Measure the real background colour of the finished file** near its edges and use that as the page colour. The result never matches the hex you asked for (asked `#DCEFE8`, got `#d1ece5`).
- **If the ground came out truly flat** (ask for no grain, gradient or vignette in it, then measure: ±1 per channel is flat), set the card to that colour and use no fade at all. The picture can then be any size, anywhere in the card.
- **A flat ground is invisible and still covers things.** A guided Opus knew that, and still covered its own text three times in one job: a heading, a label, a card. Give the text beside such a picture a higher `z-index`, or mask the picture on that side, and look at the first letters at four times the size.
- Otherwise feather the outer few percent so no seam shows, and keep the picture's own cast shadow:

```css
.object img{
  mask-image:linear-gradient(to right,transparent,#000 7%,#000 92%,transparent),
             linear-gradient(to bottom,transparent,#000 7%,#000 94%,transparent);
  mask-composite:intersect;
}
```

- A scene in a masthead fades out towards the text: `mask-image:linear-gradient(90deg,transparent,#0002 5%,#000 30%)`, and the text sits on the plain part.
- A spot illustration on white goes onto a tinted card with `mix-blend-mode:multiply`.
- One picture can change the whole field: when the visitor turns from the radio to the watch, the page goes from mint to powder blue.
- **Two photographs that fit on top of each other can show live data.** Hand the finished picture in and ask for an edit: "keep everything outside the nine window openings exactly as it is, pixel for pixel; in all nine rooms a lamp is on". Lay the two over each other with `mix-blend-mode:difference`: only the windows may light up. Then `clip-path:inset(…)` switches on a single one. That's how a photographed hotel can show which room is yours.
- A picture taken from straight above has no top. Turn it by 90 degrees, and the pier that ran across the laptop stands upright on the phone (Astra's trick).
- `object-position` is not "where the subject is": position = (left edge of the crop) ÷ (width that is cut off). If the phone crop loses the point, make a separate picture for the phone.
- **Look at the widths in between.** A sentence that's free at 1920 and at 390 can lie on somebody's arm at 1024, 1280 or 1440. Tie the height of the opening to its width, for example `height:min(100svh,51vw)`: the crop then stays the same, and you only have to get it right once.
- If text on a picture is hard to read, move the text, crop differently or make another picture. A dark gradient over it destroys what made it worth using.
- WebP, about 100 to 300 KB each, with width, height and an alt text.

## Things drawn in code

*This section and the next describe how Astra builds its drawings. Today they're for ordering and judging: put what you need from them into the brief, and use them to say what's wrong with a drawing. They're also kept for the day a Claude model makes good pictures itself. The owner decides when that day has come. Until then don't try, not even a rough sketch to show somebody. To test a crop before you order, put plain boxes where the head, the badge and the button go.*

Astra's pots are plain SVG, and look made of clay. The recipe has six layers, and a drawing that looks flat usually stops after the first:

1. **A silhouette drawn as a path with a real profile**: a lip, a shoulder, a foot. Slightly irregular. No stroke, or a brown one at 25% opacity. (Dark outlines belong to ink drawings, below. Don't mix the two.)
2. **Decoration clipped to the silhouette**, following its form: stripes that converge at the foot, brush marks of uneven width, leaves placed with a little randomness.
3. **Volume**: one shared horizontal gradient over everything. Dark edge at 30%, light at a quarter of the way in, almost nothing in the middle, dark again on the far side, and a thin lighter rim at the end.
4. **Weight**: a second, vertical gradient that darkens only the last third.
5. **Material**: a grain texture, made once on a small canvas and used as a pattern, plus 20 to 130 speckles of different sizes.
6. **Contact**: a soft elliptical shadow under the foot, warm brown and not black. For a hollow thing, an ellipse for the rim, a lighter one inside it, and a dark gradient into the opening.

```html
<linearGradient id="glaze">
  <stop stop-color="#452509" stop-opacity=".3"/><stop offset=".09" stop-color="#7e4a1d" stop-opacity=".05"/>
  <stop offset=".25" stop-color="#fffbdc" stop-opacity=".21"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/>
  <stop offset=".64" stop-color="#4d2c0d" stop-opacity=".04"/><stop offset=".87" stop-color="#301d0b" stop-opacity=".21"/>
  <stop offset=".96" stop-color="#412a16" stop-opacity=".29"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/>
</linearGradient>
<!-- same path three times: colour, then url(#glaze), then url(#grain) -->
```

Seed the randomness so the same thing always looks the same. The full code is in [`examples/kilnbook/art.js`](examples/kilnbook/art.js): point Codex to it when you order something with volume.

For a machine or a tool, Astra uses a pen drawing instead: 1.65px round strokes in a warm dark grey, a pale metal gradient, hatching on the shaded side (a pattern of thin diagonal lines), dots for a panel, and one small spot of the accent colour ([`examples/kilnbook/assets/kiln.svg`](examples/kilnbook/assets/kiln.svg)).

## Characters in ink

For something abstract (money, errors, time, permissions) there is no object to photograph. Astra turns the abstract thing into **a character in the middle of the story**: for invoicing, a grinning coin running with a loose bill; for an error tracker, a worried red bug caught under a magnifying glass. Both are 4 to 5 KB of hand-written SVG: [`examples/drawings/coin.svg`](examples/drawings/coin.svg), [`examples/drawings/bug.svg`](examples/drawings/bug.svg). Look at both large before you order one.

Two decisions first:

- **What is it doing?** A pose with a direction and a reason: running off with the invoice, trying to sneak away. A coin that stands and smiles is a mascot; a coin in the middle of something is an illustration.
- **Which printing technique?** Old rubber-hose cartoon in one ink. Two-colour print with dots. One technique per product, used by every drawing in it.

Then it's built back to front:

1. **Speed and sparks:** a few loose strokes behind it, two or three four-pointed stars of different sizes, a small plus or two. Uneven on purpose.
2. **Limbs** as single thick curves: `stroke-width` 8 to 11, round caps, no outline. An arm is one `q` curve.
3. **Hands and shoes** as closed shapes in paper white with a 2.8 outline and three or four inner strokes for fingers, sole, laces. They're large for the body. This is where the charm comes from, so look here first.
4. **The body**, slightly rotated (12 to 13°) so it leans into the movement. A coin has a visible edge with milled lines, and an inner ring.
5. **Light on the body**: one pale stroke at the top left, one darker stroke at the bottom right. In a two-colour print, a crescent of dots on the shaded side (`<pattern>` with circles, rotated 30°).
6. **The face**: eyes that look somewhere, brows, and a mouth with an inside. Black oval eyes with a small wedge cut out, or white eyes with pupils pushed to one side and a tiny highlight.
7. **Solid black areas**: a magnifier's rim and handle, a mouth, the inside of a fold. Drawings without any black area look thin.
8. **The ground**: a flat, slightly irregular ellipse under it.

**Line weights do the work.** At least three in one drawing: limbs 8–11, outlines 2.8–5.5, details 1.5–2.6. One weight everywhere is what makes a drawing look like clip art. Outlines are the page's ink colour, whites are the page's paper colour, and there's one strong fill, two at most.

Coordinates are slightly off everywhere: no perfect circle, no exact symmetry, no straight line longer than a finger. Judge it at 800px in this order: the silhouette (filled black, is it still clear what it's doing?), then the hands, then the face.

**The same hand draws everything.** A portrait for the account menu ([`avatar.svg`](examples/drawings/avatar.svg)), an alarm clock beside a reminder, a wobbly underline below the active tab. On the error tracker's page Astra had three tiny red line icons further down, and noted: "This is the first bit that feels like it belongs to another site." They became three small prints in the same ink and dots as the bug: falling error windows, a changed page, a paper plane ([`group.svg`](examples/drawings/group.svg), [`change.svg`](examples/drawings/change.svg), [`plane.svg`](examples/drawings/plane.svg)). In the empty state the bug looks out of a cardboard box ([`parcel.svg`](examples/drawings/parcel.svg)). The character comes back two or three times, always doing something new.

**This is one hand, not the house style.** Astra used the running-character ink in two of its six jobs. The pottery, the repair shop and the hut got pots, a photographed radio and a printed panorama. For a law office whose worst fear is a missed deadline, there was no face at all. Astra asked how the app would look if it were the office's own printed stationery, and engraved a courthouse on a shore into the dark header, in thin pale lines with one brass sun ([`shore.svg`](examples/drawings/shore.svg)). A guided Opus, on the same brief, made the tear-off calendar from the office's wall. It's well made, but it also had to show the day and tear off when the work was done. The owner preferred the courthouse, which only sets the tone. When a mistake costs someone a lot, take something the people already trust, and let it set the tone without doing a job. Flat shapes without outlines work too when the drawing tells the story. In [`drill-1-opus-alone.svg`](examples/same-brief/drill-1-opus-alone.svg) a dog carries the drill home, and a dotted outline on the shelf shows where it belongs.

**The test for any drawing:** look at it at its final size as if someone else had sent it to you. If it looks like a road sign, clip art or a children's book made of circles, it isn't ready. Send it back and say what you see, or leave it out and let the type carry the page.

## The mark

Every product gets a small mark and a wordmark, even in a prototype. It is most of the reason a screen feels like a product and not like a template.

- Drawn from the product's own object: a pot cut into four bands, a clock face with one red hand, a mountain with the sun behind it. Two or three shapes, one or two colours, 300 to 700 bytes of SVG.
- The wordmark is the heading typeface, a little heavier (600 to 700) and tight (about −0.045 to −0.06em).
- Let it return: in the header, the footer, the favicon, on a small drawing further down.

## Icons

Draw or choose one set: 24px grid, one stroke weight (about 1.65), round caps and joins, `currentColor`. Give the subject its own icons (a pot, a bunk bed, a hiker, a sunset). Put the icon beside its word. An icon alone is for the most familiar actions only.

## Small human marks

One or two, never more, where the product has a person in it: a pencilled note with an arrow beside the button, strips of tape on a photo, three ink strokes that make a radio sound alive, a signature, the notches of a ticket. They work because the rest is clean and quiet. In a serious or technical product, leave them out.
