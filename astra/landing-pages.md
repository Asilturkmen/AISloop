# Landing pages

A page for somebody who has never seen this. You tend to write a long one: hero, logos, three features, steps, quotes, prices, final call. Make a short one, and spend the time on the first screen.

## The first screen

Four things, and nothing competes with them:

1. **One picture, from edge to edge,** that tells the visitor's own problem or this place's story ([`pictures.md`](pictures.md)).
2. **One short sentence**, large, that belongs to that picture and to no other. The best ones make you smile. "The neighbourhood sleeps. We brew." "Looking doesn't fill it."
3. **One plain line** that says what this is, for whom and where: "a shift schedule for small cafés", "a hotel with nine rooms by the sea". The visitor may wonder how it works, never what it is.
4. **One button** that starts the real thing.

The header is quiet: mark, name, a few links ([the navigation](#the-navigation)). Add no card, no badge and no row of icons to the picture. (Without a picture, a working piece of the product takes its place: "No Codex?" in [`pictures.md`](pictures.md).) The owner about the blue shutter: "This curiosity is great for a hero. […] The details come when I scroll. No need to crowd it. It's like what advertisers do."

**Never a wall of lettering,** which means type with nothing beside it. A first screen made of giant letters or numerals was turned down each time. A large headline beside a picture is fine.

**The text never lies on the subject, at any width.** On wide windows tie the height to the width (`height:min(100svh,51vw)`), and the crop stays the same. At 1920 × 930 the picture then fills the window, at 1440 the next heading may show below it. Somewhere around 1000px it stops working: the words run over the person. From there down to about 600px keep the wide picture and put the words above it, on the picture's own ground colour (on the page's colour if somebody is cut off by the upper edge, or they'd float). The upright picture is for phones, and there too its height follows the width: on a short phone the words slid onto the guest's hand. On a tablet it would be 1600px high. Look at 1920 × 930, 1440, 1280 × 720, 1024, 768, 390 and a short phone (375 × 667). The sentence, the line and the button are visible at each of them.

## The story ends at the bottom

The last picture is the same place, and one thing has changed. **The last line answers the first**: write the two together, and read them aloud one after the other. Both are things a person there could say. Look for an opening after which something can change: at the start the guest behind the wet window says "If only this rain would stop", and at the end "Let it rain a little longer". The address, the hours and the button stand in the last picture, so the visitor gets the end of the story and the practical part at once.

| | First | Last |
|---|---|---|
| Shift planner | The shutter is down, a cat waits. "Who's opening tomorrow?" | Shutter half up, the cat is fed |
| Coffee roaster | A cat asleep on the sack. "Our coffee rests for three days." | An empty sack and a hot cup. "Friday. It's awake." |
| Dinner planner | Somebody stares into an empty fridge. "Looking doesn't fill it." | The same fridge, full |
| Pide restaurant | Two hands take the first pieces from both ends of a very long pide. "You from one end, I from the other." | The hands meet over the last two. "We'll meet in the middle." |
| Neighbourhood restaurant | A lady with pearl earrings wipes the pan clean with bread. "Dipping your bread is nothing to be ashamed of." | The waiter holds up the spotless pan. "Did we wash this one already?" |

## The navigation

Three bars, each shown on an empty page, were turned down together. The fourth was liked ([all of them](examples/same-brief/README.md#navigation-and-contact)). It has no bar.

- **On the opening the words lie on the picture:** mark, name, three or four links, one button. No box, no line below. A soft shade of the picture's own dark colour behind them keeps them readable.
- **The submenu opens in the same place.** The shade grows deeper, and the three rooms stand in a row under the word that was pressed: name, price, one line on what's different about it. No panel, no photographs, and the swimmer in the picture stays in sight. A panel with three room photographs was one of those turned down. "It turns the sea into a property ad," said Codex.
- **After the opening a thin strip,** about 60px, on the page's colour. The button takes the brand's colour now.
- **On the phone** the mark, the button and the menu sign. The menu covers the screen, on the same picture made darker: first what people came for, with prices, then the other pages, at the bottom the languages and the button. Everything fits without scrolling, on a phone 320px wide too.
- **It has to behave.** Pointing opens it, a click keeps it open, Esc closes it and gives the focus back, Tab goes through it and closes it on the way out. The way from the word down to the last entry mustn't close it.
- **Judge it on the opening it belongs to,** never on an empty page.

## The contact section

Three were turned down together, and they were one and the same: a flat colour, a white box with the form, an object beside it. The one that was liked is a photograph from edge to edge, and everything lies on it.

- **The picture is somebody answering.** The swimmer from the opening is out of the water, still wet, a towel round her shoulders, and has just picked up the telephone. Not a telephone, not a key, not an envelope: those are signs for "contact".
- **Order it with room at both sides.** Seen from straight above, about 2.75 times as wide as high, the person in the middle third, the left and right thirds calm and dark. Ways to reach the place go left, the form goes right. No box: the fields are darker patches of the same wood, with a light edge.
- **The headline is what the person says:** "Kulaç Dokuz, how can I help?" Below it the number, large, then the hours, the address, how to get there. What can be pressed looks like it.
- **The form asks for two things:** where the answer goes, and the question.
- **Up to 700px high** in a window of 930. It may be more than the footer and must be less than the opening.
- **On the phone and the tablet** the picture stands on top, whole, and fades into its own ground colour. The words and the form come below it, never over the person.

## The footer

It's the end of the site, and not a second opening. Six footers for three names, names hidden ([all of them](examples/same-brief/README.md#six-footers)). The owner chose three, and said about all six: "No need to overdo it. This isn't the hero section, it's the end of the site, and that's what it has to say."

- **Low.** All six were 820 to 914px high in a window of 930, as high as an opening. About half a window is enough, less if there's little to say. The same wave at 488px instead of 901 has lost nothing ([before](examples/same-brief/footer-3-wave.webp), [after](examples/same-brief/footer-7-wave-calm.webp)).
- **The links are what's seen first:** two to four groups, each with its heading, everything visible. Beside them what people scroll down for: telephone, address, hours. Don't bury those among the legal links. On the phone the links stand in two columns, each 44px high.
- **A picture is a guest here.** Chosen: a dog in the corner that has stolen a sock, a swimmer between two groups of links, the last wave running out into the white page. Not chosen: a head in the middle, five pairs of legs across the whole width, a hand with a card as large as a poster. Those were heroes.
- **One quiet strip at the bottom** for the year, privacy, terms and the languages.
- If the page ends with a closing picture, the footer below it has none, or the two become one: the surf at the top of the footer washes over the lower edge of the photograph above it ([seen here](examples/same-brief/contact-4-counter-with-footer.webp)). No white strip between them.

## In between, only what they came for

Two to four sections. For a place: the goods, photographed, with names and prices, and how it works here. For a service: the person who does it, what they do in the words of the trade, four real questions. For software: the product, working.

- Leave out every section you'd have to invent content for. Logos of customers, quotes, ratings and numbers of users are facts that belong to the client. Ask for them.
- Use the width. A row of goods from edge to edge, or two unequal halves. Not a narrow column in the middle.
- At most three different backgrounds on the page.
- Somebody who has just read the price wants to start there. Put the button right under it.

**If the product is software, let people try a piece of it**: a working part of the real interface with sensible data, one interaction, no tilted screenshot. It comes right after the first screen and goes on with the story: "Tuesday, 18:40. Onur can't come." Say at the top whose part they're playing, let them go straight to their own, and show the result everywhere it would appear.

**For developers and other sceptics** the working thing starts inside the first screen. One plain claim it can keep ("Find the deploy that broke it."), one typeface, humour in the drawing and never in the interface. No glow, no terminal typing to itself.

## The form behind the button

It opens over the page, or as a sheet from the bottom on the phone. Ask for the least that makes an answer possible. Errors stand under their field and say what to do. Afterwards: thanks in the same voice, what happens next, one button. In a demo, say that nothing was sent.

## On the phone

It's a poster again and not the desktop stacked: its own upright picture, the sentence, the line and the button, all in the first 844px. Below, what they came for comes before what you'd like to tell them.
