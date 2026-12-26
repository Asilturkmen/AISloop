# Design like Astra

We gave Opus and Astra the same briefs and put the results side by side without names. One person, the owner of this repository, chose. In the first rounds Opus without this guide was never chosen. Then Opus sessions that had nothing but the guide entered five rounds, and in four of them their work was among the chosen, beside Astra's or ahead of it. This page is what makes the difference.

## You and Astra

| | You tend to | Astra |
|---|---|---|
| **Idea** | goes into the layout: a diagram people must learn to read | goes into one picture, the words and the order of things. The layout is one people know |
| **Picture** | a drawing out of rectangles, or "a photo" | one moment, with material, light and wear |
| **Colour** | a palette, then places to put it | taken from the picture, then one accent in three or four small places |
| **Loudness** | everything at 70% | nearly everything at 20%, one thing at 100% |
| **Identity** | the name in the heading font | a mark, a wordmark, a voice, a detail nobody else would have |
| **Finish** | works, looks right, done | thirty more looks |

You're better at something too, and these products need it: showing only what the app can know, asking what happens when two people disagree, noticing what is awkward for people, clicking through your own work for the hole. Keep all of that in the order, the words and the states. It goes wrong only when it moves into the picture or the layout.

## What the owner chose

| Chosen | Not chosen |
|---|---|
| A closed blue shutter, a cat waiting on a stool. "Who's opening tomorrow?" | Seven dishes in giant letters, edge to edge. "I hate this kind of thing" |
| A cat asleep on a coffee sack. "Our coffee rests for three days." | Two good ink drawings for the same shop |
| Two hands start on a very long pide from both ends. "You from one end, I from the other." | An island hotel at sunset, every window lit. "Directly AI generated" |
| Booking in three plain steps: dates, rooms, your stay | A calendar made of tiny houses whose windows mean "taken" |
| A list of patients, a painted portrait for each | A task app that opens with a large picture. "What kind of site is this?" |
| A bakery's panel that opens with what to bake today | The same panel, opening with yesterday's report |

Read down the left column: at the door **one picture that tells a story and one short sentence**, inside **a plain tool with something of its own world in it**.

**Whose taste is this?** One person's. Some of this guide is craft and holds for most people: a layout they know, true words, one loud thing, text that never lies on the subject. Some of it is that person's taste: a photograph with a joke at the door, the whole width used, photographs rather than drawings, no wall of lettering. **Your user's taste comes first.** When they like or dislike something, write it into the project's `DESIGN.md` in their own words, under "What the user chose", and from then on it outweighs this page.

## How to work

**1. Find the person's sentence.** What would they say out loud when they arrive? "Is it worth repairing?" "When can I pick up my pot?" It decides what is on the first screen and what comes first.

**2. Decide which side of the door they're on.** One product often needs both, as two different pages.

| | At the door | Inside |
|---|---|---|
| Who | Somebody who has never seen it | Somebody who has come to do something |
| First screen | One picture, one sentence, one button | The work itself: the list, the day, the menu. No hero |
| Picture | Large, and it tells the visitor's problem or this place's story | Small, or it's the goods: a dish, a room, a patient. Large only in an app that's [opened for one answer](web-apps.md#an-app-thats-opened-for-one-answer-on-the-phone) |
| Heading | Can be the person's sentence | A plain name: the day, the place. The news is a figure, a badge or the first row |

Test: show the first screen to somebody for three seconds. Can they say what it's for?

**3. Choose a layout people know.** A list with a detail sheet, a mail reader, a shop and a cart, an opening with a picture and one button. If you have to explain it, choose another one.

**4. Choose the one thing worth loving.** A moment, an object or a character from the product's own world. Would a stranger like it in the first second, without a caption? Look for it in the person's story, not in the dictionary: for an invoicing app called Tally, the notched stick the word comes from looked like a dirty branch, and a coin running off with a bill was funny.

**Give it no work.** It's there to be liked. Your strongest habit is to let it show amounts, progress and stages, and that turns it back into a diagram. One thing is allowed: it may be in one of a few states that everybody reads without a key. The tea man stands in goal while somebody is missing, the real keeper once the team is complete. A window is lit when the flat has paid. The cat sulks when it rains and lies on its back when the sun is out. The test: **take the picture away. Is every fact still there, as a figure or a word?** Then it's fine. (Photographs of the goods themselves, a dish on a menu or a room in a hotel, are content and aren't meant here.)

**5. Think it through with Codex, before any code.** Codex isn't only the photographer. Write the brief into one file, with what the user has liked and turned down so far, and two ideas of your own into another. Then one call: put the two paths into a copy of [`think-together.txt`](../think-together.txt) and send it with `codex exec --sandbox read-only --skip-git-repo-check --effort high < question.txt`. It takes about a minute. Codex writes its own ideas first, and only then reads yours.

- **Show, don't describe.** Attach what the user liked and what they turned down (`-i liked.png no.png`), and say in the brief which is which. Six pieces thought through without pictures were all turned down. The two after them, with five pictures attached, were both liked.
- **Don't put your ideas into the question.** Whoever reads them first has the same ones.
- **An idea you both had** is often the one everybody has. Keep it only if it's also the best.
- **Take the reasons, not the verdict.** For a hotel's contact section Claude had ordered an aerial photograph as a map. Codex: "Your generated picture shows a road that doesn't exist, and a guest will believe it." It went. Codex in turn wanted to hide the one sentence about the bus stop behind a button, and that stayed in sight.
- **A remark is about the thing it was said about.** "Don't overdo it" was about a footer. Carried over to the navigation and the contact section, it made both of them dull.
- What you still disagree about, try out with the real content. Then write into `DESIGN.md` what won and why.

**6. Describe the finished screen as a picture**, in five to ten sentences, before any code: the largest thing and where it sits, the background, the corners, what comes just below. Then the phone. Ask whether the screen really shows what you said it was about: an idea called "the bench, with your radio on it" died when the bench became a photo in the right column. Compare it with one other idea and say why this one won.

**7. Invent the brand.** A believable name if there is none, a small mark drawn from the product's own object, a wordmark, somebody who is speaking.

**8. Get the picture first.** Order it ([`pictures.md`](pictures.md)), look at it large, keep it or send it back. Then take the page's colours from it. (No picture? Take them from the material of the thing itself: enamel, paper, wool.)

**9. Build the main view with real, consistent content**, and make the first action really work.

**10. Look, write down what bothers you, fix that, look again**, across sizes and states ([`looking.md`](looking.md)). Astra did it twenty to forty times. This is half of the work. Stop when two or three looks in a row find nothing.

## Before you deliver

1. Could someone use this without learning anything?
2. What is the one thing here that someone would show a friend? Is it made well enough to be looked at twice?
3. Is everything else quieter than that? Shrink the screen to a thumbnail.
4. At the door: is it clear what this is? Inside: is the answer to the person's sentence visible without scrolling, on the phone too?
5. Is the window used, at 1920 as well?
6. Does every word tell the truth about what the system knows and does?

Tell the user what the idea is, what you compared it with, and what you're not sure about.

## Pictures to open before you begin

In [`examples/same-brief/`](examples/same-brief/), as images, large:

- **Doors:** `shifts-1-opus-guided.webp`, `coffee-1-opus-cat-whole-page.webp`, `restaurant-1-astra-pide.webp`, `restaurant-4-opus-bread.webp`
- **Insides:** `clinic-3-after-astra-looked.webp`, `flats-2-astra.webp`, `hotel-1-booking.webp`, `tasks-inside.webp`, `football-app-match.webp`

Take the amount of care from them, never the arrangement. They're answers to their own briefs, and if two of your designs for different products look like sisters, the second one was copied.

Don't avoid the ordinary parts either. Warm paper, serif headings, cards, tinted badges and round initials are fine. A screen is generic when **nothing in it was made for this product**: no picture, no mark, no words of its own, no colour with a source.

## When you're stuck

| | |
|---|---|
| The idea is weak, or the brief is vague | [`thinking.md`](thinking.md): six briefs where yours went ordinary, and the question that was missing |
| Something bothers you and you can't say what | [`lessons/`](lessons/): weight, type, colour, space, composition, pictures, each with an exercise |
| You order a drawing or a single object, or a picture has to do something unusual in the page | [`drawing.md`](drawing.md): recipes, two full orders, techniques |
| You want to see more work, with code and logs | [`examples/`](examples/) |
