# Decisions

Every decision about the repository and the guide, newest at the bottom. A decision is changed only by adding a new entry that supersedes it; old entries stay for the record.

Format: `D-NNN · date · decision`, then the reason and, for design decisions, the evidence (board, vote, source).

---

## Repository

**D-001 · 2026-11-19 · AISloop is a plain-Markdown rulebook that agents read on request.**
Not a plugin or an installed tool. A user hands the repo to an agent ("design X using AISloop"); the agent reads it and follows it unless told otherwise. Projects that don't mention it are unaffected. A Claude Code plugin wrapper may be added later as an optional shortcut.

**D-002 · 2026-11-19 · Public repository, MIT license.**
Anyone may use it. It holds design preferences only, no personal information.

**D-003 · 2026-11-19 · No third-party assets in git.**
Screenshots of Apple or other products stay in `research/_private/` (ignored by git) and on private review boards. The repo holds our own rules, our own example code and links to sources. No Apple logos, icons or fonts. Reason: copyright and trademark; also, the value is in the distilled rules, not the images.

**D-004 · 2026-11-19 · Rules are written in English.**
The main readers are agents: English costs fewer tokens and matches design vocabulary and Apple's own documentation. Only the README has a Turkish version (`README.tr.md`). Review boards and discussion with the owner are in Turkish.

**D-006 · 2026-11-19 · Every research round ends with a visual review board.**
A private web page showing options side by side, with like / dislike / unsure and a note field per item. Votes are stored with the board and read back directly. Results become entries in `preferences.md` and here.

**D-012 · 2026-11-22 · Boards ask only real taste questions.**
Details that are minor, or that obviously change from project to project, are decided by the lead, recorded with the reason, and reported to the owner in a line; they don't go to a board or a follow-up question. Owner, after round 2: "don't make me pick everything; if something obviously changes per project or is very minor, you can decide it". Extends the round-1 rule that page-type decisions are never asked.

**D-018 · 2026-12-22 · AISloop's main part is now Astra's way of designing; the Apple part is optional.**
The owner finds the interfaces GPT-6.3 Astra designs in Codex clearly better than Claude Opus's, and wants a repository that hands that ability over: connect AISloop, ask for a design "like Astra", and Opus works that way. Where AISloop isn't connected, none of this applies. `AGENTS.md` became a short router (Astra by default, `APPLE.md` when an Apple look is asked for); the Apple rulebook moved behind `APPLE.md` unchanged. The two are never mixed: the Apple part has fixed tokens and one taste, the Astra part starts from the product each time.

**D-019 · 2026-12-22 · The Astra guide follows what Astra does, not what it says about itself.**
Version 1 was written from interviews: arrange the page by an unusual relationship from the subject, reject ideas that fail a "cancel test", make the first revision large. A fresh Opus given that version produced a literal, loud infographic, no better than without a guide. Astra's own work on real briefs showed the opposite: familiar layouts, one lovingly made object, colour taken from it, a first render close to the final one, and thirty or more small corrections. Version 2 was rewritten from those logs, stylesheets and screenshots. The interviews stay in `astra/source/` as background.

Checked the same night on four briefs (a mountain hut, invoicing, an error tracker, a law office's deadlines), one fresh run each without the guide, with it, and by Astra: `astra/examples/same-brief/`. In our judgement the guided run beat the unguided one each time; Astra stayed clearly ahead on invoicing. On the serious brief unguided Opus was already good, and the guide changed the making and the loudness, not the idea. One run per cell and our own eyes; the owner's choice came later (D-020).

**D-020 · 2026-12-22 · The owner's choice, and the guide corrected after it.**
On the four briefs of D-019 the owner chose Astra each time, guided Opus once beside it (Culprit), and unguided Opus never. This overrules our own reading that the law office was about level. Names were hidden on the page, but our summary came first, so it wasn't strictly blind. We have choices, not reasons. Comparing the pairs, we found three differences that hold across them: guided Opus gives its object a job (four of four apps; Astra none of four, and neither does the dog that was chosen), it writes the news as the largest heading (Astra's five apps name the place, the day or the person), and it reads "quiet" as "bare" (hardly any tinted status badges, the object mostly loose on the page). The guide had caused the second ("it is sometimes the headline itself") and encouraged the third; the rule against the first was there but too weak, and one of its examples broke it. Changed: `astra/README.md`, `web-apps.md` ("The home screen"), `craft.md`, `looking.md`, `making-things.md`, `DESIGN-template.md`.

A fifth brief the same morning (running a block of 24 flats) went against the first point: Astra made the building's windows the flats, lit when the dues are paid, with the totals in figures and a plain list one tap away. Opus with the corrected guide had the same idea and rejected it because of the rule. The owner: "both are good this time, I found it hard to choose, but Astra is still slightly better." The owner picked both, Astra slightly ahead, and had first taken Astra's design for Opus's, so the name didn't decide it. The gap got smaller (one brief, one run each), and "the object never carries a status" was too strict. It now has four conditions (`astra/README.md`, step 3). Two more points came from the pair: one picture carries the screen, not three, and an example's arrangement is not a template.

**D-021 · 2026-12-22 · The Apple part leaves this repository. AISloop is about Astra only.**
The owner wants one repository with one purpose: teaching Opus to design the way Astra does. The Apple rulebook (`APPLE.md`, `preferences.md`, `foundations/`, `patterns/`, `tokens/`, `templates/`, `examples/`, `checklist.md`, `apple-native/`, `research/`) will get a repository of its own. Until then its last complete version is commit `368db6f` in this repository's history. The entries that concern only that part (D-005, D-007 to D-011, D-013 to D-017) were taken out with it and can be read there. This supersedes the second half of D-018. `tools/capture.mjs` stays, because looking at screenshots is half of the method.

**D-022 · 2026-12-22 · The concept: Astra's eye, Opus's head.**
The owner put it as joining the strengths of the two, rather than turning Opus into a second Astra. The READMEs were rewritten around that, with a new cover: one pencil, red at one end and blue at the other. `astra/README.md` got a section, "Keep your own strengths", with what Opus did well in the tests by itself: showing only what the app can know, asking what happens when people disagree, noticing what is awkward, and clicking through its own app. The examples come from its notes in those tests. Whether naming them keeps them alive is untested.

**D-023 · 2026-12-22 · First win for guided Opus, and a new way of working: Astra in the open.**
Sixth brief: redesign an existing, working app (a veterinary clinic) without losing its name, logo, colour, records or functions. The owner chose guided Opus over Astra. It still had one run each, and Opus had the guide as it was before "Keep your own strengths" (D-022). What the owner liked in Astra's version was the menu: moved from the side to the top, so that the list gets the full width. From here on Astra isn't run in the background. It works in the owner's visible Codex tab, and is asked to look at Opus's screens as well as to design its own.

The first such look was at the clinic design the owner had just chosen. Astra found eight things, among them a calendar that drew lengths nobody had recorded, the vet's name lost at 1280px and one patient with two statuses on one screen. We checked them against the code, and they were right. After the changes a second look found three small ones and nothing to undo, and the owner chose the version after the look over the one before. This is now a step in the guide (`astra/looking.md`, "Let Astra look"), with a plain condition: Codex has to be there, and no real people's data goes into the pictures. `astra/web-apps.md` got "Menu on top or at the side" and "Redesigning what exists".

**D-024 · 2026-12-22 · Second win in a row, and the review now uses the app too.**
Seventh brief: a morning panel for a bakery with three shops, the kind of screen that usually ends as four number cards and a chart. The owner chose guided Opus, "I just liked it more". Astra then reviewed the winner, with the running app and not only the pictures. It found seven things. Three were real errors that no screenshot shows: approving one request sent an unfinished draft along, suggestions were always rounded up (about 49 extra pieces a day), and the hours over a chart didn't match its bars once a shop was selected. All were fixed and got a test. One of the tests found an eighth: a pending request vanished while another change was in the draft. `astra/web-apps.md` got "Screens full of numbers"; `astra/looking.md` now asks the reviewer to use the app and to work out a number by hand.

**D-025 · 2026-12-22 · A landing page may open like an advertisement.**
Eighth brief: a landing page for a shift planner. The owner chose guided Opus, "much better", the third time in a row. They first asked whether its opening (a closed shutter and a waiting cat) was off the subject, because it doesn't show the product. We were about to add a card from the app to it. The owner then decided against that: the curiosity is what's good about it, the details come with the scroll, and it shouldn't be crowded. `astra/landing-pages.md` got the conditions under which such an opening works, so that it doesn't turn into "a nice picture and no product". Astra, asked to review the page, would have left the opening alone too. Its five points were about what follows (the example on the phone, the manager's own part, the old group chat without the new one, a phone number nobody uses, no button at the price). All were carried out, and the opening stayed the same to the pixel.

**D-026 · 2026-12-22 · Astra teaches, Opus learns.**
After eight invented briefs the owner stopped us: the point is that Astra teaches Opus to design, and we had drifted into repairing the logic of made-up products. From here on there are lessons instead of duels. Astra looks at Opus's existing screens with an eye only for type, colour, space, balance and pictures, explains how it checks, sets an exercise with a marking scheme and marks the result. What worked goes into `astra/lessons/`, with before and after; Astra's own words are in `astra/source/lessons.tr.md`. No new product is invented for it.

Two things came out at once. The guide's rule "a tinted badge in every row" was wrong: it had been copied from one Astra screen without asking why it worked there. And the eye's checks can be made executable: `tools/squint.mjs` makes the small picture Astra gets by squinting, and weighs areas against each other, because Opus can't squint.

**D-027 · 2026-12-22 · Codex makes every picture.**
The owner: whatever we try, Claude can't draw the way Codex does. Keep teaching it, but wherever a picture is needed, have Codex make it. They added that this is about creating pictures only. So Opus writes the brief, judges what comes back and places it; layout, type, colour, components, icons, simple marks and charts stay with Opus. Without Codex there's a marked place with the finished brief, not a home-made drawing. The recipes for drawing in `astra/making-things.md` stay, and Astra keeps teaching how pictures are made: today as a language for ordering and judging, and just in case a later Claude model can make them itself. Asked again the same day, after a sketch of a dog made of ellipses that was only meant for measuring: "just learn, don't even try". Changed: `AGENTS.md`, `astra/README.md`, `astra/making-things.md`, both READMEs.

**D-028 · 2026-12-22 · The door and the inside. Use the width.**
The owner saw a task app by guided Opus and didn't like it: only the middle of the page was used, and they couldn't tell what kind of site it was. Both were faults of ours. The screen had been measured at 1920px and never looked at, and its opening was a hero about the subject of one task. On the same day they said they love an opening that makes people curious or explains the site, and that not every design needs one, and asked how to balance the two. Our answer: at the door a hero, inside the work. Changed: step 1 in `astra/README.md`, "Use the width" in `astra/web-apps.md`, sizes and two signs in `astra/looking.md`. Next rounds show several concepts of the first screen only, the owner chooses, and only the chosen one is finished.

**D-029 · 2026-12-22 · Rounds of concepts: one familiar trade, three or four sites, the owner chooses.**
The owner thinks this teaches fastest, and so do we: Astra's marks had become ten out of ten every time, while one sentence from the owner changed the guide. Per round one trade that everybody knows, sites by Opus and Astra without names, more than one may be chosen, and only the chosen one is finished. First round, a dinner planner: Opus's layout and Astra's photographs were chosen and joined. A type-only concept had been dropped before the vote: the owner saw it by chance and hated it. Changed: "Photograph or drawing?" in `astra/making-things.md`, lesson 6, "What the owner can't stand is type alone" in `astra/landing-pages.md`, examples.

**D-030 · 2026-12-22 · An opening is one photograph with a story, and the last section ends it.**
Second round of concepts, a neighbourhood coffee shop. The owner chose both photographs, one by Opus and one by Astra, and neither of the two drawings. On the finished dinner planner: "it turned out great". The four openings chosen so far share a recipe: one photograph, one moment, one short sentence that is also a fact about the business, and the same place again at the end with the problem solved. A drawing now needs a reason. Changed: "Order the last picture together with the first" in `astra/landing-pages.md`, the shape of a picture in `astra/making-things.md`, examples.

**D-031 · 2026-12-22 · A person and a moment, not a postcard. And a plain tool.**
Third round, a small hotel with a booking screen. The owner chose Astra's two sites, called one of its openings "directly AI generated", and said of Opus's "One light is missing" that the idea was beautiful but not worked out. Compared with the pictures they liked, the weak one showed nobody doing anything: sunset, symmetry, lit windows, and an order full of praise that ruled out people. On the booking screens the plainest won over two clever ones. All of it was followed, and the before and after are in the guide. Changed: "When a picture looks generated" and "When the idea is good and the picture isn't there yet" in lesson 6, "The idea rewards a choice" in `astra/web-apps.md`, `astra/making-things.md`, `astra/looking.md`, examples.

**D-032 · 2026-12-22 · The hotel round is closed. An idea that doesn't land is let go.**
The owner about the results: "the others are very beautiful". That confirms the finished Kulaç Dokuz (the plain booking screen with clear rows, the end of the story) and Astra's new opening for Fenerardı. About "One light is missing", with a picture of its first version: "it just can't work this one out, leave it, let the idea go." We did. Its two versions stay in lesson 6 as a comparison, marked as not approved. Changed: `astra/lessons/6-pictures.md`, `astra/web-apps.md`, `astra/looking.md`, examples.

**D-033 · 2026-12-24 · Four out of four, and a test that wasn't clean.**
Fourth round of concepts, a neighbourhood restaurant where guests order from the table with their phone. Two sites by Astra, one by the Opus that writes this guide, one by a new Opus that worked from the guide. The owner chose all four: "all of them are extremely good." We had written down a guess before the vote and got two of the four right. The opening we thought too crowded and grey, and the one we thought too familiar, were chosen as well.

Afterwards we looked at what the new Opus had really been given. An agent started from a session is handed that session's notes and the owner's latest messages, so it had seen a few lines about the owner's taste besides the guide. All of them are in the guide too, but that isn't a clean test, and we had called it one. Whether the same happened in the first eight briefs can't be checked any more. From now on the new Opus runs as a session of its own, without memory and outside this repository, as it would in somebody else's project.

Astra then used the four ordering screens side by side and found one fault in each, its own two included. Changed: "The last line answers the first" in `astra/landing-pages.md`, "Somebody who comes once, on a phone" in `astra/web-apps.md`, what a flat ground covers and the widths in between in `astra/making-things.md`, words tied to a picture in lesson 6, what to do without Codex in `astra/looking.md`, the goods' own photographs in `astra/README.md`, the comparison in both READMEs, examples.

**D-034 · 2026-12-24 · The short guide replaces the long one.**
The guide had grown to about 22,500 words that an agent was told to read before its first design. We wrote it again in 7,000 and let both compete on one brief, an app for arranging the weekly football match. Two new Opus sessions, this time really clean: separate processes in empty folders, without memory, conversation or our instructions, one with each guide. Two more entries by Astra. The owner chose all four, "all of them are very good again". Both sessions needed about 18 minutes and wrote about the same amount, so the short guide doesn't save time. It gives the same result with a third of the reading, and that leaves more room for the user's own project. One run each, one judge: that's an indication and not a proof.

Both sessions named the same gap, the parts of an app that's opened every week on the phone, and the same contradiction, an opening that fills the window and yet shows the next heading. Both are closed. For the first, Astra used all four apps side by side and found real faults: in both apps by Opus the "Undo" message lay on the next button.

Changed: `AGENTS.md`, and in `astra/` the files `README.md`, `landing-pages.md`, `web-apps.md`, `craft.md` and `looking.md` in their short form. `making-things.md` became `pictures.md` (always read) and `drawing.md` (when you're stuck). The lessons, `thinking.md` and the examples stay as they were, for when they're needed. The long versions are in the history, last in `478c398`. Football shirts with three stripes, which the generator likes to draw, were taken out of the pictures before they came here.

**D-035 · 2026-12-24 · For people who aren't us.**
The repository is meant for strangers, so we looked at it as one. Three things were missing.

*Whose taste is this?* One person judged every round. The guide now says which part is craft and which part is that person's taste, and that the user's own taste comes first. What the user likes and dislikes is written into the project's `DESIGN.md`, in their words, and outweighs the guide.

*No Codex?* The old rule was a marked place with the order in it. A new Opus session on a machine without any image tool showed something better: a working piece of the product in the picture's place, one strong colour, and the same kind of joke. It deliberately left no empty frames, and we changed the rule accordingly. The owner hasn't judged that design yet.

*Tools that need an installation don't get used.* Four sessions in a row skipped `tools/squint.mjs`, because it wanted `npm install` and an installed Chrome or Edge. `tools/browser.mjs` now finds the project's own Playwright and any browser on the machine, and both tools accept a file instead of an address. Tried on macOS only.

Also changed after two sessions on a household budget: the rule for the object's job became a test ("take the picture away, is every fact still there?"), widths between phone and laptop, and "never put an unfinished month beside a finished one".

**D-036 · 2026-12-24 · Opus without the guide competes again.**
In the last two rounds the owner chose everything, so the rounds no longer said whether the guide matters. From now on one entry comes from a session without it: the same brief, the same tools, the same limits, only the guide is missing. The owner learns which one it was after choosing.

The first three briefs. *A garage's panel, redesigned:* the owner chose one of the two designs with the guide and praised the little cars of the other. Neither the design without the guide nor Astra's was chosen. The one without the guide kept all 31 functions and had the most direct answer, a column in the words the receptionist will say. We took that into the guide. What it lacked was a picture and calm: 451 words on the first screen, where the others had 281 to 338. *A service that watches web shops, in English, no image tool:* the owner liked neither design. Without the guide the shop's night was a round dial with three rings, and a session with another model had the very same idea. With it, the service strolled through a shop full of enamel signs. We had expected that one to be chosen. Neither had a photograph, so pages without pictures now stand in the guide as the last way out. *The settings page of a React app with its own design system:* both sessions kept to the system, and the pages came out nearly the same. We say so in the README.

What it costs: 23 to 56% more tokens, and between two minutes less and five minutes more.

Also new: a short way through the guide for one more screen in an existing system, a section on settings, and `tools/cutout.swift`. A session that got nothing but the link cloned the repository, read the right pages and opened the nine pictures in half a minute, so the README now says that a link is enough.

**D-037 · 2026-12-24 · Half as much.**
A family's budget, four designs, names hidden: two by new Opus sessions with nothing but this guide, two by Astra. The owner chose all four and for the first time said what was best where: the opening of one by Opus, and the interface of one by Astra, "the most beautiful". We had guessed neither.

Counted on the first screen at 1920 × 930:

| | Words | Pieces of text with a figure | Text under 14px | Median size |
|---|---|---|---|---|
| Opus, two apps | 350 and 366 | 98 and 98 | 32% and 26% | 14 and 15.5px |
| Astra, two apps | 181 and 173 | 47 and 43 | 3% and 3% | 17 and 17px |

Astra shows half as much, larger, and keeps the rest one tap away. That's now a rule in `web-apps.md`. From the next round on we ask for the best opening and the best interface separately.

**D-038 · 2026-12-24 · The answer stands on the photograph.**
In two rounds in a row the owner named a favourite interface, once by Astra and once by Opus. Both have one card with a photograph, and the answer to the person's question is written on it. The calm panel without a picture lost, and so did the full one. So for a tool that should have a face: one photograph as the ground of the answer, half as much around it, and small pictures of the things in the rows. This replaces "many tools need only small ones, or none".

**D-039 · 2026-12-24 · A shop, and the first goal reached.**
A sock shop, one design by a new Opus session with nothing but this guide and one by Astra. The owner chose both. The guide had almost nothing about shops, and the Opus session said so, so it now has a section on them.

That makes four of five rounds in which Opus with only this guide was among the chosen: the football app, the family budget, the garage and the sock shop. The goal was four of five. There's a catch, and it matters more than the goal: in all four Codex took the photographs. The fifth, a service that watches web shops, had no image tool, and there neither design was liked.

**D-040 · 2026-12-24 · For people who have only Claude.**
The owner's decision: most people don't have both Claude and Codex. This repository teaches Astra's way to Opus, so that somebody who has only Opus gets excellent designs in any project they put it into. Astra is the teacher and isn't needed when the guide is used.

What can be taught is taught: the idea, the layout, the calm, the words. What can't be taught is taking photographs. Where those come from without an image tool is open, and it's the next question to solve. From now on the guide is tested without one.

**D-041 · 2026-12-24 · Two AIs, one pencil: the repository connects Claude and Codex.**
The owner's decision, and it changes D-040. Nearly every design they liked lives from a photograph by Codex, so a promise made to people who have only Claude couldn't be kept. The repository now says what it is: it connects the two, takes what each one does best, and lets them design web apps and websites together. With Claude alone the guide still works, and the README says plainly what is missing then.

New for this:

- **The front page.** The pencil with both names comes first, like the opening of a site. Then two old panels beside what became of them, then how the two work together, and only after that how to use it.
- **[`tools/codex.mjs`](https://github.com/Asilturkmen/claude-codex-design/blob/c340edd/tools/codex.mjs), the connection itself.** One file without dependencies: a photograph from an order, a look at finished screens. Tested on a Mac with real jobs. The Windows part is written and untested.
- **[One job from start to end](astra/examples/together/).** Claude found the fault in Codex's photograph, Codex the fault in Claude's app. The app had passed all of its own checks while a point turned 1.250,50 into 1,25. So the rule in [`looking.md`](astra/looking.md) got firmer: let the other one use the thing if you can. Looking finds what weighs too much, using finds what is wrong.

**D-042 · 2026-12-24 · The licence: use it freely, and name the author.**
The owner's decision, it replaces the licence in D-002. Everybody may use, change and share AISloop, but has to name Asil Türkmen as the author and link to asilturkmen.com. MIT asks only that its notice stays in the copies. CC BY 4.0 asks for the name and the link whenever the material or a changed version is shared, and people know it. One licence for everything, the small programs too, so that nobody has to look up which part follows which rule. Copies taken while it was under MIT stay under MIT.

The licence covers AISloop itself, not what somebody designs with it. On those pages a credit is welcome and not required.

**D-043 · 2026-12-24 · One message sets it up.**
Most people don't have Codex on their computer, and the README asked them for three installations and a line with a path. The owner's decision: one message to copy, right under the cover, and Claude does the rest. The person only signs in to ChatGPT. It has to stay extremely simple, so the README holds the message and nothing else, and the details are in [`SETUP.md`](SETUP.md), which Claude reads.

- **It goes into the person's project,** into `.claude/skills/aisloop`, and stays out of their git. Claude Code finds it there by itself. In three new sessions "Design the booking page", without the name AISloop, was enough each time. Other projects aren't affected, as before.
- **The message names where Codex comes from.** Claude Code now starts in auto mode, and auto mode doesn't run an installer from the internet unless the user's own words name its source. "Read this page and install it" can fail there.
- **`tools/codex.mjs` is gone, and Node.js with it.** Claude calls `codex exec` directly. Codex answers with the path of the picture and doesn't have to write a file itself, which has been reported to fail on Windows ([openai/codex#34958](https://github.com/openai/codex/issues/34958)). A look asks for high effort, because a new Codex starts at low and all our rounds ran at the highest.
- **The setup ends with a picture,** a pencil with a red and a blue end. Only that proves the sign-in, the plan and the pictures together.

Astra read the draft and found the worst mistake in it: in a folder that was unpacked from the archive, `git pull` would have worked on the person's own project. It also got the message down to four short lines that fit on a phone.

Tested on a Mac in separate sessions: with Codex, and in a home folder without it, with OpenAI's real installer up to the sign-in page. Not tested yet: Windows, and a sign-in by somebody who has never used Codex.

The middle picture on the cover is now the cat in front of the blue shutter, the owner's choice.

**D-044 · 2026-12-24 · The new name: Claude Codex Design.**
The owner's decision. "AISloop" came from the first goal, designs that don't look like AI slop, and read like the opposite of what this is. What counts for the name now is that people find it. GitHub's search looks at the name, the description and the topics, not at the README, so the name says in plain words what is inside: `claude-codex-design`. The cover and "Two AIs, one pencil." stay.

- **The skill and its folder are called `codex-design`,** in `.claude/skills/codex-design`. Anthropic's rules for skills don't allow "claude" in a skill's name.
- **Copies under the old name** keep working. Pasting the setup message moves them to the new folder. GitHub forwards the old address, as long as nobody makes a new repository called AISloop in this account.
- **Older entries on this page** say AISloop and `.claude/skills/aisloop`. They stay as they were written.

**D-045 · 2026-12-26 · Opus with the guide is the favourite, and what we never practised.**
A booking program for hairdressers, the kind of job that had failed before: software, with nothing to photograph. Four designs, names hidden: a new Opus session with nothing but this guide, one without it, two by Astra. The owner chose the guided Opus and one by Astra. Best opening, best interface and favourite all went to the guided Opus. We had guessed Astra for the interface and the favourite.

- **Photograph against drawing, cleanly for once.** The favourite and one of Astra's had the same idea, two customers in one chair, without knowing of each other. One is a photograph, the other a drawing. The photograph won. One comparison is no proof, but it's the third in the same direction.
- **The answer on the photograph** made the best interface for the third time (D-038).
- **Half as much has a lower limit.** The guided Opus came down from about 360 words (D-037) to 195 and won. Astra's emptiest app, 93 words, wasn't chosen.
- **The control without the guide** wasn't chosen either. Its picture was the timetable itself.

Then the owner named what comes next: the contact section, the navigation, the footer, and phones. We looked back at 17 of our sites, by Opus and by Astra. On the laptop 15 of them have two to four links at the top, the other two none. On the phone three have a menu, and eleven simply drop some or all of the links. On none does anything stay within reach while you scroll. Nine footers are one line with the name and a remark. None has a contact page. The guide has one sentence about headers and none about footers. The next round is about nothing else.

**D-046 · 2026-12-26 · A footer is the end, not a second opening.**
After D-045 the owner had asked for the contact section, the navigation and the footer. We misread that and had three whole websites made for a flower shop. None was liked: "I didn't ask you for a flower shop." So now the parts alone. Six footers for three names, one each by Opus and by Astra, names hidden. Chosen: two by Astra, one by Opus. And the remark that matters more than the vote: don't overdo it, this is the end of the site.

All six were almost as high as the window. In the three that weren't chosen the picture had the main part. Two of those were by Opus, and they were the two it had liked best among its own. New in [`landing-pages.md`](astra/landing-pages.md): a section on footers. The height in it, about half a window, was our conclusion. The wave at that height went back to the owner the same evening, and they liked it.

**D-047 · 2026-12-26 · They think together, before anything is built.**
The owner: "Don't use Astra only for making pictures. Brainstorm. The point of this repository is to join the strengths of the two agents into one great design skill." Until now the guide called Codex for photographs and for a look at the end, and our rounds let the two compete.

Tried on three contact sections, in the open Codex tab, and on three navigation bars, with a single `codex exec` as a reader of this guide would do it: 56 seconds. Claude writes two ideas for each into a file. Codex writes its own first, and only then opens Claude's. For the contact sections both had, without knowing of each other, the woman on the telephone and the appointment book. Codex threw out two of Claude's six ideas, one of them for a reason Claude hadn't seen: a generated aerial photograph used as a map shows a road that doesn't exist. For the navigation it threw out two more, both of them clever things that would have moved or puzzled on every page.

New: step 5 in [`astra/README.md`](astra/README.md) and the question in [`think-together.txt`](think-together.txt). Weak ideas went before they cost anything.

**It doesn't make a design good by itself.** The owner turned down all six things that came out of it, three navigation bars and three contact sections, and gave no reason. Ours, from the screens: "don't overdo it" was about the footer, and we had written it into the other two briefs as well. So all three contact sections became the same thing, a flat colour, a white box with the form, an object beside it. And the bars stood on an empty page, where none can look like anything. In the openings the owner had chosen before there is no bar: the words lie on the photograph. The second try is D-048.

**D-048 · 2026-12-27 · A photograph is the ground, and a part is judged in its place.**
After the six in D-047 were turned down, one navigation and one contact section for one hotel, between the opening and the footer the owner had already liked. Both liked. What was different:

- **Codex saw the pictures.** Two that were liked and three that were turned down, attached to the same question. Its answer began with what separates them.
- **No bar, no box.** The words lie on the photograph, in the navigation and in the contact section.
- **One story.** The swimmer from the opening answers the telephone, and the surf of the footer washes over the table. Codex had the counter and the telephone, Opus put the swimmer there.
- **One piece instead of six.**

New: sections on navigation and contact in [`landing-pages.md`](astra/landing-pages.md), pictures in step 5 and in [`think-together.txt`](think-together.txt). All four changes came at once, so we can't say which of them did it, and it's one hotel with a view of the sea. The next test is a name without a landscape.

**D-049 · 2026-12-27 · On the phone the photograph may be the whole screen.**
The owner dropped the hairdresser and asked for phone interfaces. One app everybody knows, the weather, three first screens thought out with Codex, each of them working. All three liked: "all three have turned out really good." Until now the guide said that inside an app the picture is small. That stays true for tools with lists. For an app that's opened for one answer it doesn't.

- **Three layers:** the answer on the calm sky, the moment in the middle, one control on the wall below. It's the same rule as in D-048, the photograph is the ground.
- **The control changes the picture.** Nine photographs for three screens, six of them made from the first three.
- **Codex's last look** found what 77 passed checks hadn't: advice that forgot the umbrella, and a number that read as something else. A look at the finished page found two more, a strip that came to rest at the wrong hour and a page that scrolled by itself.

New: a section in [`web-apps.md`](astra/web-apps.md), one line each in [`README.md`](astra/README.md) and [`looking.md`](astra/looking.md). With all three liked, the vote doesn't say which is best. And it's a first screen: whether the idea carries a whole app, with other places and a week, hasn't been tried.
