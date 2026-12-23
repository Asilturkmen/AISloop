# Looking at your own screen

In the five jobs with a log, Astra looked at its screens 33 to 41 times before it stopped. You usually look four or five times, mostly to confirm that things work. This is the easiest of its habits to copy, and it shows in the result.

## What really happens

Asked about its habits, Astra said its first revision is often large and disruptive. Its logs show something else. **The first render was already close**, because the picture was decided in words beforehand and the main object was made first. In the pottery app, the opening composition "changed surprisingly little" between look 1 and look 35: the shelf moved up by 12 pixels. What followed was dozens of small, exact corrections, and one large one in the place where the answer had been buried.

So don't tear up a good first screen to prove that you're revising. But if the first render isn't close, something was skipped earlier: go back to the picture or to the object. Polishing won't save it.

## The loop

1. Render one view at one real size, in one real state. Save it with a number, and keep the bad ones. (No browser tool? [`tools/capture.mjs`](../tools/capture.mjs) takes screenshots with an installed Chrome or Edge, or with `--browser <path>`. Run `npm install` in `tools/` once.)
2. **Open it and write what you noticed**, in the first person: where your eye went first, what you like, what bothers you. If nothing bothers you, write that and move on.
3. Fix that, and say how big the change is. (How Astra looks for weight, type, colour and space, step by step: [`lessons/`](lessons/).) Leave the rest alone.
4. Next view or state. Reach states by really clicking, and not only through a prepared URL.

Rotate through the sizes: 1920 × 930 (look at it, don't only measure it), 1440 × 900, 1280 × 720, 390 × 844, then 1024 wide, 320 to 375 wide, and a short phone. Where text stands on a photograph, look at 1024, 1280 and 1440 as carefully as at 1920: that's where it runs into the subject. Rotate through the states: normal, one thing wrong, just added, full, empty, finished, reduced motion, keyboard focus, a very long name.

## What it notices

These are Astra's own words from two logs, cut to the relevant part. Read them for the kind of thing it sees.

**The answer is in the wrong place**
- "I read 'Loaded' twice before I found what Nora is most likely to want, a little date all the way down on the right." It moved the date up 300px, next to her pot, from 14px sans to 29px serif.
- "'Ready' three times, 'shelf B' once and tiny." The shelf number took the date's place, and the extra sentence went.
- "The piece and the dismiss control are both louder than the problem."

**Text that breaks badly**
- "The worst break on this screen is 'Cone' at the end of one line and '06' on the next. That's exactly the distinction this product is supposed to make easy." The two codes became a pair, side by side, in large figures.
- A last line with a single word on it: "There's a stray 'yours.'", and a lone "crackle." at the end of a paragraph that "irritates me". It rewrites the sentence or balances the paragraph. Every time.
- "The headline reads almost 'Isitworth'." Tracking was too tight for that face, so it backed off and gave the words more space.

**Something sends the wrong signal**
- "The close button is getting an enormous red focus ring on entry, which reads as an error." Focus now starts on the dialog's title.
- "Cooling and ready are also identical greens here." One moved to blue, and then the same blue was carried through on the phone.
- "There is a green zero beside Ready, which makes little sense."
- "'Start firing?' above an actual picture of an electric kiln, followed by a paragraph explaining that this doesn't start the kiln." The button became "Mark as firing".

**Words that promise or repeat too much**
- "A date for an unassigned pot could sound like a promise." The caption became "Earliest possible firing".
- "I'm saying 22 years twice."
- "'Check your clay' tells Ben to do something. The next sentence says Mina needs to do it."

**Things that are nearly there**
- "The little pots in the load list look bottom-heavy against the text." Each was lifted by an amount that depends on its shape, 0 to 13px.
- "I see four and a few pixels of a fifth underneath a rule […] I did this to myself with the 31vh height limit." It removed the scrolling inside the panel and made a compact row for full loads.
- "The peach highlight is too square and the remove icon is right on its edge."
- "The underline on Aksel's signature, on the other hand, is a *spear*."

**And what it leaves alone**
- "The tape just catches his hair. I like this."
- "The third ledge just meets the bottom edge. I prefer this to shrinking everything until the last labels fit."
- Often it changes nothing, and says so: in 9 of its 40 looks at the pottery app.

## Checks that aren't about looks

Between the looks it runs the real thing: choose a file, change it, remove it, mistype the email, close and come back; two tabs booking the same bed; Back, Escape and Tab; an automatic accessibility check; no sideways scroll at any width from 320 to 1920. This found real bugs, and several changed the design.

## Let Astra look

If Codex is on the machine and the user is fine with using it, show Astra your finished screens before you deliver. You see your own intentions; it sees the picture. On the clinic's app, which the owner had already preferred to Astra's own version, it found eight things. The worst were a calendar that drew lengths nobody had recorded, a vet's name lost at 1280px, and one patient with two different statuses on the same phone screen. Opus had saved 66 screenshots of that app and seen none of them.

Give it the pictures as files (a laptop, a small laptop at 1280 × 720, the phone, one conflict) **and the running app**, say who uses the screen and what must not change, and ask:

> Open the pictures and look. If this were your screen, what would you change? The five to eight most important things, in order. For each one: what you see and where, why it bothers you, exactly what you would do. Don't be polite, and don't speak in general. Also say what you would leave alone. Then use it: do the main job while another change is still waiting, with one piece of data missing, and work out one number by hand.

The last sentence matters most when the screen has numbers. In a bakery's panel, the pictures were fine. Using it showed that approving one shop's request also sent the owner's unfinished draft, and working out the figures showed that the suggestions were always rounded up.

Check each point against the code before you act on it. Fix them, write a test for each one that can be tested, run the functions again, and ask once more for at most three remaining faults. Two rounds are enough. (The owner chose the clinic's app after this look over the one before.) The pictures go to OpenAI, so never send real people's data.

**No Codex?** Give the same question to a fresh agent of your own that hasn't seen the work. If you may not start one, open all pictures again at the very end, thumbnails first, and answer the question in writing as if somebody had sent them to you.

## When something large is wrong

Signs, and the first thing to try:

| You see | Try |
|---|---|
| Everything is equally loud, and the thumbnail is even and busy | Remove one competing element. Quiet the colour of everything except the main object and the main action. |
| It looks like a diagram, an infographic or a children's book | The object isn't made well enough. Go back to [`making-things.md`](making-things.md), or take the drawing out and use a familiar list or table. |
| The object shows an amount, progress, or a state you have to explain | It has the wrong job. Give the job to a badge, a figure or a plain list, and let the object be a picture. (When it may show something: step 3 in [`README.md`](README.md).) |
| Everything in the picture is beautiful, and nobody is doing anything | It'll be called AI generated. Order it again: a person, a moment, an ordinary hour ([lesson 6](lessons/6-pictures.md), "When a picture looks generated"). |
| The user has turned the same idea down twice | Let it go. Keep what it taught, and start from another sentence. |
| Several pictures of the same size | Keep the best one and make it larger. The others become icons or go. |
| It looks like a sister of one of the examples | You took the arrangement, not the way of working. Go back to the person's sentence and choose the container again. |
| The heading of an app screen is a sentence of news | Name the place. Move the news into the first row, a badge or a figure. |
| Empty sides at 1920, and the header's edges don't match the content's | Let the content use the full width: another pane, another column ([`web-apps.md`](web-apps.md), "Use the width") |
| Somebody asks what kind of site it is | The largest thing shows the subject and not the product. Inside a tool, make the tool's own thing the largest. At the door, show the problem it solves. |
| It's calm, but looks empty or unfinished | Put the object inside a band or a card, give statuses an icon and a colour, and close the holes between the blocks. |
| You have to explain how to read it | Use a layout people already know. Keep the idea in the object, the words and the order of things. |
| It could belong to any product | It has no thing, no mark and no words of its own. Add those, not effects. |
| The first screen is an introduction and the work starts below | Shorten the introduction to a heading |
| On the phone, the answer needs a scroll | Put the answer beside the object, at the top |

## When to stop

When two or three looks in a row end with "no change", and the states you haven't looked at are used up. Then write down what you would still change, and what you couldn't test: a real phone, a real user, the real photos.
