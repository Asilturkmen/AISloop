# When the idea is weak

Opus and Astra each answered the same six briefs in words, without seeing the other's answer. Then Astra read Opus's answers and named the step where each one went ordinary. Astra answered in Turkish; the quotations here are translated and sometimes shortened. The original is in [`source/six-briefs-astra.tr.md`](source/six-briefs-astra.tr.md).

**How to use this file.** These are answers on paper, not built screens. Use the "missing question" of each one to sharpen what a screen has to *say and answer*. Don't take the layouts as models: when Astra really builds, it picks calmer and more familiar ones, and puts the idea into an object, the words and the order of things ([`README.md`](README.md)). It later built the first brief for real. The bench with the cleared space was gone, and a red radio on a mint page had taken its place ([`examples/halden`](examples/halden)).

The missing questions are all of one kind: **does the screen really show what you said it was about?**

## 1. A one-person watch and radio repair shop

*Goal: people send a photo of the broken thing and ask for a price.*

- **Opus:** idea "the bench, with your object on it". Screen: cream page, serif headline on the left, bench photo on the right, three steps below.
- **Missing question:** "When someone picks a photo, where on the bench do they see their own object?" The idea died the moment the bench became a picture slot in the right column.
- **Astra, first version:** the bench photo fills the right 790 of 1440px, edge to edge. It shows a radio with one knob missing, whole, shot from phone height, so it doubles as an example of a useful photo. When a photo is chosen, the customer's preview replaces the example. It rejected a giant macro shot of a watch movement: that leaves the radios out, and shows a photo no customer could take at home.
- **Astra, bolder version:** a single overhead shot of the bench across the first 780px. A petrol-green work cloth touches the top and both sides. Two thirds of a cherry-red radio enters from the left, an opened brass clock from the right. Between them is a cleared space 520px wide with a 70px title and the button. When a photo is chosen the title shrinks and **the customer's own picture lands in the cleared space**, at its own proportions.
- **Its verdict:** the bolder one wins with a good real photo. With a fake-looking one, the first version wins: an artificial workshop costs a one-person business its trust.

## 2. Night shift in a vaccine warehouse

*Forty cold rooms, one person. Goal: notice the problem and do the right thing.*

- **Opus:** idea "quiet when all is well, trouble rises to the top". Screen: dark, alarm list, 8 × 5 grid, a tile that pulses.
- **Missing question:** "What rises: the room or the event?" Sorting a list of events is harmless. Moving forty rooms around confuses the person who has learned where room 17 is.
- **Astra:** the rooms never move. Four columns of ten on the left, 850px. On the right, 470px for the open event: "Room 17", 36px, "Above the upper limit · 6 min", the latest readings against the dashed limit line, and a button that opens the procedure for that room. Missing data is its own state in its own colour, and the line breaks where readings are missing. Nothing blinks, and a new event never replaces the procedure the person is reading.
- **Left out on purpose:** a button that closes an event just because someone has seen it. And it said what it couldn't know: the order of actions has to come from the warehouse's approved procedure.

## 3. Three siblings, their mother's medicines

- **Opus:** a today list with ticks. "2 medicines left today." The card collapses when ticked.
- **Missing question:** "If my brother gave the pill a minute ago and hasn't touched his phone yet, what does this screen know for certain?" "2 left" is a claim it can't back up. Collapsing the row then hides the evidence the next sibling is looking for.
- **Astra:** one shared record per planned time. "08:00 · Vitamin D", "No record yet", and the button "Record as taken". Afterwards: "Elif recorded it at 08:06. No second record was added." The row stays. It never writes "not taken" when all it knows is that there is no record.

## 4. Ferry tickets between islands

- **Opus:** idea "departure board". Screen: sea photo over 60% of the first view, with a search card on top.
- **Missing question:** "How many departures can be compared at first glance?" The photo pushed the most valuable part of its own idea below the fold.
- **Astra, first version:** no photo. "Where a sea picture would go, I fit one more sailing." Rows of 76px, departure time at 28px, the total for all passengers on the right. "The 14:10 is full. The 14:40 has 2 seats."
- **Astra, bolder version:** the two pier names stand at 76px on the left and right of the page. They are the title, the search form and the column headings at once. Departure times run down under the first letter of the first pier, arrival times under the second. Each row is 98px with 48px times, joined by a thin line that carries the duration and the total. The chosen sailing turns into a cobalt band from one edge of the window to the other. **After the search the form doesn't go away: it becomes the heading of the timetable.** The colour comes from a timetable printed in two inks.
- **Its verdict:** better than the first for short one-way crossings. With connections, vehicle types and fare classes the middle fills up, and the plainer rows win.

## 5. An open-source tool that finds slow SQL queries

- **Opus:** dark page, headline left, terminal right typing its output, a before-and-after of a fixed query.
- **Missing question:** "If I install this now, which part of that picture will I get myself?" The promise slid from finding a slow query to explaining and fixing it. Nobody said the tool does that.
- **Astra, first version:** the largest thing is the output a developer would want to see from their own database, as selectable text, complete from the first moment. No typing effect: the reader wants to examine the result.
- **Astra, bolder version:** four sample queries take 1200 × 520px. Under each is a 48px bar of solid terminal block characters, all to one scale: 1840, 230, 92 and 46 ms become 1120, 140, 56 and 28px. One long red-orange bar, three short black marks. The difference in time does the work of a slogan.
- **Its verdict:** the one it was least sure of. If the real numbers are close together, the idea fades, and "I won't pick the sample to get a good-looking bar."

## 6. "Members and permissions" in invoicing software

*A boring screen.*

- **Opus:** table, role selector, drawer. It also wrote the best question of the six, "Who can send an invoice?", and then drew a screen where you could only find out by opening one drawer after another.
- **Missing question:** "Can my own question be answered on this screen?"
- **Astra:** find the person first, then see what their role allows, in words, without leaving them: "Can view and edit invoices. Can't invite members." It admitted it had missed Opus's question too, and added a filter: *Can → send invoices*, worked out from the real access rules.
- A boring screen gets the same care, and the result is allowed to look plain.

## What stayed the same across all six

One decision: **the first thing you see changes what you do next.** At the repair shop that's a photo, in the warehouse it's how long the limit has been exceeded, in the family it's who made the record.

What changed was density, tone of voice, how much area the picture gets, and motion. Someone who looks for forty rooms in the same place every night gets a dense, fixed layout. Someone who will ask for a repair price once in their life gets space, and two sentences in the repairer's own voice.

## Habits worth copying from how it answered

- It rejects ideas for a reason a user would feel: "it shows a photo no customer could take at home".
- It says what it can't know, and doesn't design as if it did.
- It gives a verdict on its own bolder version, including when the quiet one is better.
- It notices its own reflexes. After writing "no shadow" six times it said: "I can't give six separate reasons." After choosing Inter twice, it said that was because it felt safe.
- It checks the sentence on the screen as hard as the layout: is it true, and does the screen know it?
