# Looking at your own screen

Astra looks at its screens 33 to 41 times before it stops. You usually look four or five times, mostly to confirm that things work. This is the easiest of its habits to copy, and it shows. The number isn't the goal: you're done when two or three looks in a row find nothing, in every size and state.

The first render should already be close, because the picture was decided in words and made first. If it isn't close, go back to the picture or the idea. Polishing won't save it. If it is close, don't tear it up to prove that you're revising: what follows is dozens of small, exact corrections.

## The loop

1. Render one view at one real size, in one real state. (No browser tool of your own? `node tools/capture.mjs --url page.html --out look/1 --widths 1920x930,390x844`. [`tools/`](../tools/) uses the Playwright of your project and the browser on the machine. If there's no Playwright, run `npm install` in `tools/` once: one small package, no browser. No Node on the computer? Chrome and Edge do it alone. Put the page into a frame of the size you want, `<iframe src="page.html" style="border:0;width:390px;height:844px">` on a body without margin, and open that file: `<browser> --headless --screenshot=look/1.png --window-size=390,844 --hide-scrollbars --user-data-dir=<temporary folder> frame.html`. Without the frame a phone is laid out 500px wide and cut off.)
2. **Open the picture and write what you noticed**, in the first person: where your eye went first, what you like, what bothers you. If nothing does, write that and move on.
3. Fix that one thing. Leave the rest alone.
4. Next size or state. Reach states by really clicking.

**Sizes:** 1920 × 930, 1440 × 900, 1280 × 720, 1024, 390 × 844, 320, a short phone. Look at each of them. Checking for overflow isn't looking.
**States:** ordinary, one thing wrong, just done, full, empty, finished, a very long name, keyboard focus, reduced motion.

## What to look for

- **The answer is in the wrong place.** "I read 'Loaded' twice before I found what Nora wants, a little date all the way down on the right."
- **Text that breaks badly:** one word alone on the last line, a pair torn apart ("Cone / 06"), letters that touch.
- **A wrong signal:** a focus ring that reads as an error, two states in the same green, a green zero.
- **Words that promise or repeat too much.** "I'm saying 22 years twice."
- **Where it comes to rest.** Look again two seconds after loading, when every movement has ended. A strip of hours that slid in stopped at 16.00 instead of now, and 77 automatic checks had passed. (Move the strip itself, never the parts it snaps to.)
- **Things that nearly fit:** a fifth item peeping out under an edge, an icon on the rim of its box, a picture that covers the first letter of a name.

## Five checks for the eye

[`tools/squint.mjs`](../tools/squint.mjs) makes the small picture, covers an area and weighs areas against each other: `node tools/squint.mjs --url page.html --out look/1 --weigh "dates=455,436,42,430; names=599,436,240,430"`.

1. **Shrink to 360px wide.** Without reading, name the first three things you see, in order. Is that the order you want? An even mosaic means that everything is equally loud.
2. **Count downwards.** Is there a column of badges, dates or buttons heavier than the names beside it? Take away its fill first, then its lines.
3. **Cover the strongest part.** If the rest suddenly works, that part is too strong. Did the last thing you added change the order?
4. **Look in grey.** Are the heading, the selected row and the warning still there?
5. **Follow two or three vertical lines down the page.** Does everything of the same rank start on them? Which distance is tightest, and does it belong to what's nearest?

Change **one** thing at a time (size, then weight, then colour, then space) and see which one solved it. Try a value in both directions.

## Signs that something large is wrong

| You see | Try |
|---|---|
| Everything is equally loud | Remove one competing thing. Quieten all but the picture and the main action |
| It looks like a diagram or a children's book | Take the job away from the object. Use a list or a table people know |
| Everything in the picture is beautiful and nobody is doing anything | Order it again: a person, a moment, an ordinary hour |
| Somebody asks what kind of site this is | At the door, say it in one plain line. Inside, make the tool's own thing the largest |
| Empty sides at 1920 | Another pane or another column |
| It's calm, but looks unfinished | Icons and small colour back in, the picture inside a band or a card, close the holes between the blocks |
| It could belong to any product | It has no thing, no mark and no words of its own. Add those, not effects |
| It looks like a sister of an example | You took the arrangement. Go back to the person's sentence |
| On the phone the answer needs a scroll | Move it to the top |
| The user has turned the same idea down twice | Let it go |

## Use it

Click through the main task in a real browser: add, remove, undo, finish, reload, go back, lose the connection, open a second tab. Then with the keyboard. An automatic accessibility check in every state, and no sideways scroll from 320 to 1920. This finds real bugs, and some of them change the design.

## Let somebody else look

You see your own intentions. If Codex is on the machine and the user is fine with it, show Astra your finished screens. Put the question below into a file, without its last sentence, and send it along with the pictures: `codex exec --sandbox read-only --skip-git-repo-check --effort high -i screen.png phone.png < question.txt`. Astra finds most when it can use the app, so for a whole app ask the user to open Codex in the project and to paste the question there ([what that found once](examples/together/README.md#4-astra-uses-the-app)). If there's no Codex, take a fresh agent of your own that hasn't seen the work. If you can't start one, look at your pictures again as if somebody else had sent them, thumbnails first. Give the pictures as files **and the running app**, say who uses it and what must not change, and ask:

> Open the pictures and look. If this were your screen, what would you change? The five to eight most important things, in order. For each one: what you see and where, why it bothers you, exactly what you would do. Don't be polite, and don't speak in general. Also say what you would leave alone. Then use it: do the main job while another change is still waiting, with one piece of data missing, and work out one number by hand.

Check each point against the code before you act on it. Two rounds are enough. Never send real people's data.

## When to stop

When two or three looks in a row end with "no change", and you've seen every size and state. Then write down what you would still change, and what you couldn't test: a real phone, a real user, the real photos.
