# Web apps

Tools, lists, booking, dashboards. You usually make either a tidy admin panel that could belong to anyone, or a clever diagram people have to learn. Astra makes a familiar tool with something of the product's own world in it.

## Familiar layout, own world

Six real examples:

| Product | Layout everyone knows | What makes it its own |
|---|---|---|
| Pottery kiln | Items on the left, a cart on the right | The items are pots standing on wooden ledges; the cart is the load, with a pen drawing of the kiln |
| Mountain hut | A guest table, most overdue first, with a side column | A panorama of the ridge and the hut behind the date; at the side, a plan of the bunks and tonight's soup pot with "20 kişilik" (for 20 people) |
| Invoicing | A summary on top, a plain table below | The summary is a yellow ticket that does the subtraction ("Yours to keep"), with a coin running off with a bill; each job in the table has a small drawing |
| Law office deadlines | A week strip, the day's list, the open case beside it | A dark letterhead with an engraved courthouse, repeated on every page; in the open case, the deadline drawn from the date of service to the last day |
| Block of flats | A summary: one large card, two small ones beside it | The large card is the building at night. Each window is a flat, lit when the dues are paid, with the total above and a switch to a plain list |
| Error tracker | A mail reader: list, then a large open message | The open message shows the deploy, the burst of errors after it, the changed lines and their author |

So choose the skeleton first, by the job:

- **Work through a queue:** list and open item (mail reader).
- **Put things together:** source and sheet (shop and cart).
- **Watch and react:** list ordered by urgency, with the reason and the action in each row.
- **Look after one thing over time:** cards with a picture and steps.
- **Do one task:** a single column with the result beside it or below.

A shape can carry through as well. In the invoicing app, the ticket on the home screen has a tear-off end with two errands. The confirmation after sending is the same ticket in green, and on the phone it tears the other way. That makes five screens feel like one product, without a single extra decoration.

Then ask where the product's object lives in it. Usually in the items themselves, the header, or one panel at the side. In a tool, it supports the work and never pushes it below the fold.

## The home screen

Where guided Opus still loses to Astra. Build it from these parts, then leave out what the product doesn't need (Astra's error tracker has no picture inside the app at all).

- **The heading names the place, the day or the person.** One to three words, 46 to 54px in Astra's apps, about 21px in a dense tool. A sentence with the news in it changes every hour, has to be read, and takes the room of three rows.
- **The object lives inside something with an edge**, near the top: a band across the page, a ticket, a card. Astra's hut has a 200px band with the panorama fading in behind the date; the law office a dark header with the courthouse, and the week strip overlapping its lower edge; the invoicing app a yellow ticket; the block of flats a dark card that takes a third of the screen. These are four answers to four products, and not a template: find the container this product suggests. An object standing free on the page becomes a column of its own and leaves a hole under it.
- **One picture carries the screen**, a second small one at most. Three medium pictures compete, however good each one is.
- **Data uses ordinary parts.** Beds are numbered squares in four colours with a key of four words. Days are a week strip with dots. Nobody has to learn that a folded blanket means "on the way". When the object itself may show a fact: step 3 in [`README.md`](README.md).
- **Decide whether the rows are to be compared, or a few of them found. Then take the lightest mark that does it.** States of equal weight: an icon and a word in its colour, always at the same place in the row, and a pale ground behind each only where the row has no other boxes to compete with. A state that must be found: it alone keeps a ground, and the others lose theirs ([lesson 3](lessons/3-colour.md)). Plain grey "expected", five times under each other, says nothing at a glance.
- **Small things carry the colour:** initials in four or five pale tints, a small tile per kind of job, an icon beside every menu item and beside the labels in a detail view. Large areas stay calm. That's what makes a quiet screen look alive and not empty.
- **The blocks form a rectangle.** Columns start on one line and end close to each other. Look at a thumbnail: a hole in the middle of a column, or a tall block beside a short one, is what makes a screen look unfinished.

## The idea rewards a choice. It's never needed to make one.

Four booking screens for a hotel with nine rooms. The owner found the plainest one the most successful, and that's a lesson about yours.

| | |
|---|---|
| [![Calendar, rooms, summary](examples/same-brief/hotel-2-astra-booking.webp)](examples/same-brief/hotel-2-astra-booking.webp) | **Astra, "the most successful".** Three stations in the order people decide: dates, rooms, stay. Each has its name as the heading. Under every day "6 free". A room has a photo, a price and a number to press. |
| [![Nine rooms, 14 nights, green is free](examples/same-brief/hotel-1-astra-booking-first.webp)](examples/same-brief/hotel-1-astra-booking-first.webp) | **Astra.** One row per room with its photo and price, 14 nights, green is free. Choosing a room is "a bit easier to understand" here. |
| [![A calendar made of small houses, a large house in the middle](examples/same-brief/hotel-4-opus-before-booking.webp)](examples/same-brief/hotel-4-opus-before-booking.webp) | **Opus.** The hotel's own windows as the control: lit is taken, dark is free, and every day of the calendar is a tiny house. You have to learn it, it contradicts itself (the window you choose lights up too), and nobody sees what a room looks like before choosing it. |
| [![Nine rooms, 31 nights](examples/same-brief/hotel-3-opus-booking.webp)](examples/same-brief/hotel-3-opus-booking.webp) | **Opus.** Nine rooms by 31 nights, with a joke in other guests' bars ("extended"). Astra: "I'd take those out. Those nights are closed to me anyway." |

**Decide what to leave out.** Asked what it had left out on purpose, Astra said: which rooms are free on which day. The calendar only has the number. The list then shows the rooms you can have *for all the nights you chose*. That's the one question the guest has.

**The finished version** ([picture](examples/same-brief/hotel-1-booking.webp)) joins the two screens the owner liked:

- One row per room: photo, name, price, and a word for its state. Free, taken, chosen. Colour repeats the word and never replaces it.
- One light tint means "you can choose this" everywhere, in the calendar and in the list. The product's strongest colour means "yours".
- A taken room says what's in the way ("12 to 13 July taken"), so people can move their dates.
- While somebody is choosing the last day, the list already follows the pointer.

**Where the idea goes:** into the answer. In the [new version](examples/same-brief/hotel-4-opus-after-booking.webp) of the second screen everything is as plain as above. Then you choose a room, and in a small picture of the hotel at night one window lights up: yours. (Our conclusion. The owner has let this hotel go, and hasn't judged the new screen.)

## Use the width

The owner doesn't like a page that uses only its middle, and they're right about tools: a centred column under a full-width header, with empty sides, looks like a mistake.

- **Look at 1920 × 930**, a browser window on a common desktop screen, and not only at 1440. Checking it for overflow isn't looking at it.
- **Extra width becomes another pane or another column**, not longer lines and not margins. In a task app, the free space beside "my tasks" became the whole team's board: 18 tasks and one's own list on one screen, without scrolling.
- **One left edge.** The logo, the first panel and the content start on the same line at every width.
- When it gets narrower, take away the least important column first. There the finished tasks became a strip with a number, which opens when you tap it.

Running text is the exception: a line for reading stays at 60 to 75 characters, whatever the window does.

## Menu on top or at the side

Decide it for each product. A side menu isn't the default. It costs about 200px of width on every screen, and on a laptop somebody pays for that. In a clinic's app the price was the vet's name in every row: with the side menu it disappeared at 1280px.

Astra looks at three things:

- **The real names and their structure.** Five short names on one level fit on top. Long names with sub-sections, counters and groups that open belong at the side.
- **What people switch between.** If one of two places they visit all day would end up under "More", the top menu has lost its advantage.
- **What the space is worth.** A list with an open item beside it needs the width. A long document in one column leaves the sides empty anyway, and there the rows a top bar takes are worth more.

Put the top menu in **one** 64px bar with the mark, the search and the person. A second bar costs a row of the list. The name of the page and its main button go in the line below, above the list.

A side menu is right when the menu itself is work: a shared inbox for several branches, each with its own unanswered messages and results, watched while something else is being read.

## Redesigning what exists

- Write down what must survive before you touch anything: the name, the colour, addresses, stored data, every function. Test each function in the old version and then in yours, with the same script.
- Look at what the old screen knew. Guided Opus dropped the clinic's four number cards and its chart, rightly, and lost the busy hours with them. They came back as "Day summary", one tap away and closed by default.
- Keep what people's hands know (the order of the menu, the words), and change what makes them search.

## Not another dashboard

Four number cards and a chart are what you draw when you haven't decided what the person needs. Give a figure its own place only when somebody acts on it, and put it next to the thing it's about: "for 20 people, 15 standard, 5 vegetarian" beside the soup pot. Counts that only sort a list belong on its tabs. If money is the subject, do the subtraction for them and show the answer, then the list they can check it against.

A greeting is fine if something useful follows it immediately.

## Screens full of numbers

For somebody who isn't an analyst. The example is a bakery with three shops: every morning the owner wants to know what was sold, what was thrown away, what ran out, and how much to bake today.

**Open with the decision, not with the report.** Guided Opus opened with today's baking list, and wrote yesterday in small type above each number ("Ended 12.35", "18 left"). Astra opened with yesterday's report, and put the list one click away. The owner chose the first. (No reason was given, this is our reading.)

| When | Do |
|---|---|
| The user will say this number to somebody, or act on it | Write it large, with its unit |
| The difference between a few values matters | Bars, all on one scale |
| It matters at what hour something changed | A time chart |
| An exact amount has to be entered | A number they can edit, not a slider or a chart |
| It's an estimate | Say so beside it, and what it rests on |
| It changes no decision | Take it off the first screen |

A chart is the wrong choice when one number is the answer: someone about to bake simit needs "165", and the chart only if they ask why.

Then check that the numbers tell the truth. All of these were in a finished, good-looking screen:

- **Add up the rounding.** Every suggestion was rounded up to the next five. That was 49 extra pieces a day, and 50 slices suggested after a day on which 46 of 48 had sold. Compare the sum of the rounded figures with the sum of the unrounded ones.
- **Axis and bars start at the same point,** in every filter. With one shop selected the names disappeared, the bars moved left and the hours didn't, so 12.35 stood under 08.
- **Only time goes on a time axis.** A bar for "left over" at the end of the day looked like a rush at closing time. Put that number in the heading.
- **Don't turn a count into money without saying at what price.** Waste at the selling price isn't the loss. "141 pieces" is certain.
- **Missing data stays missing.** The totals say how many shops they cover, and the main button leaves out the shop whose figures didn't arrive.
- **Approving one change sends that change only,** and not everything else that happens to be in the draft. If the user has changed figures, show old and new before sending. If nothing was changed, don't ask.

## The order of things

- **Most urgent first, with the reason in the row:** the guest who is 55 minutes late comes first, with "55 min late" in the status column and the last message one tap away.
- **The one-tap action is in the row**, and it can be undone: "Geldi" (arrived), then "Undo" in the message and in the record.
- **Connected things light up together.** Point at a guest, and their bunk lights up on the plan. Point at the bunk, and the guest does.
- **Draw only what the data knows.** A calendar with 45-minute blocks says when an appointment ends. If only the start is stored, that's an invention, and it will contradict the form that offers the next free time. Draw a short row that hangs from the start line.
- **A status and a button must not sound alike.** "Expected" beside a button "Arrived" reads as two statuses. The button names the act: "Record arrival". Column headings ("Status", "Next step") help too.
- **One state, one word**, on the laptop and on the phone.
- **What is confused must be shown side by side.** Cone 6 and Cone 06, large, in one box. A sentence explaining the difference doesn't work.
- **If people must trust a result, let them check it with a finger.** Astra's deadline app first showed two dates and an arrow. At look 14 it noticed that nobody could verify the 14 days without another calendar, called this more important than all the small adjustments, and added a small month with the days numbered 1 to 14. A guided Opus put the two conflicting dates on either side of the envelope they were counted from.
- **A confirmation must not cover what it confirms.** Twice in the same app, Astra's message lay on top of the row or the clock that had just changed. It gave the message its own space, and wrote the result into the record too (who, when), for whoever misses the message.
- **A warning is bigger than the thing it's about**, and offers the fix as its main button: "Move to Cone 06 queue". The second button does nothing on purpose: "Leave on hold".

## Charts

Draw one only when its shape is the evidence, and mark the moment that explains it. In the error tracker, a dashed line labelled "v2.14.0" stands at 10:24. Before it, nothing. After it, red bars. Nobody has to read an axis to know which deploy did it. Below the chart come the changed lines, and the person who wrote them with one button: "Assign to Maya".

Small bars in each row of the list show which problems are growing. They have no axis and no legend, and need none.

Keep the accent for that evidence. In a red-accented tool, if the buttons, the links and the badges are red too, the evidence disappears: there the main button is ink.

## The answer on the phone

The phone version is often for a different person with a different question. The studio manager loads kilns on a laptop. The member stands at a bus stop and wants to know when to collect a bowl.

- Write the phone person's sentence separately.
- Put the answer in the top third, beside the object, in the heading face. Astra's largest correction in the pottery app was exactly this: the date had been last on the card, in 14px. It moved up 300px and grew to 29px.
- When the state changes, the answer changes with it. Once the cup is ready, the date isn't interesting any more: "Shelf B" takes its place, and the card turns from oat to pale green.
- Sheets from the bottom instead of dialogs, one main button within reach, targets of 44px.
- Check 390 × 844, then 320 wide, then a short phone.

## Somebody who comes once, on a phone

A guest who orders from the table, books or pays has never seen this screen, has one thumb free, and won't come back to learn it. The rules for tools that are open all day (small text, at least eight rows) don't apply here. This comes from four ordering screens for one brief, all four chosen by the owner ([the menus](examples/same-brief/restaurant-order-menu.webp), [after sending](examples/same-brief/restaurant-order-sent.webp)), and from what Astra found when it used them side by side:

- **Where they are and the first dish show without scrolling.** "Table 7", then food. No welcome.
- **What they need for choosing stands before the plus:** "1 metre, for two". A dish that's sold out stays in the list, in grey, with the reason.
- **The plus belongs visibly to its own price.** In a grid of two columns the plus stood 72px from its own price and 15px from the neighbour's.
- **Adding doesn't interrupt.** The menu stays open, the plus becomes − 1 + in the same place, and one bar at the bottom carries the next step, the number and the sum. The note for the kitchen is asked for once, before sending. What Astra found hardest was "whether I need to see the whole order the moment I add a dish". It left out the window that comes up each time: "checking once, before sending, was enough."
- **What's used often is near the thumb.** Drinks are ordered after the food, and a tab at the top edge is the furthest place on the phone.
- **Each order has its own state.** On Opus's screen, rice that was already on the table went back to "in the kitchen" when somebody ordered an ayran.
- **Say when, if the kitchen knows it:** "The şakşuka at 19.47, everything by 19.56."
- **The sum stands in the button that asks for the bill.** On another screen the bar at the bottom covered half of the 800 TL it was about. Try it with a long order.

## Data

- Write the data before the layout, as a small world that agrees with itself. If there are 12 pieces on the shelf, count them. Totals, lists, badges and details must match after every action.
- Use names, places and dates that sound real for the product. Avoid real companies.
- Include the difficult ones: the longest name, the person with two bookings, the item with a missing field, the group of six.
- State the current time in the demo, and calculate from it.
- Native date and time fields follow the browser, not the page. On a Turkish screen Astra found `12/18/2026` and `05:00 PM`. Where a date matters, show it in the page's own format and look at the field in a picture.

## States

Design these as real screens and look at each one:

- **Ordinary**, half way through the day.
- **One thing wrong:** late, blocked, mismatched, offline.
- **Just done:** the item has moved to its new place and is marked for a few seconds.
- **Full:** the eighth pot, the last bed. The layout tightens instead of scrolling inside a panel.
- **Empty the first time:** the object again, one sentence, one button. It isn't the ordinary screen with zeros in it. Astra's first version greeted a new user with "All caught up!" and three zeros, and it called that "a bad first impression". The same ticket now says "Let's get you paid."
- **Nothing found:** what was searched, and a way back.
- **Finished:** what happens next, and when.
- **Didn't work:** what was kept, what didn't change, try again.

Four things are often forgotten: focus returns to where it was, Back works, input survives an error, and a second tab doesn't sell the same bed twice.

## Density

- Someone who uses it all day: 14px text, rows of about 50px, at least eight useful rows on a 1280 × 720 laptop. Count them.
- Someone who comes once: space, one question at a time, larger type.
- Between 768 and 1100px good layouts fall apart. Check there, and let the side sheet go below or behind a button.
- No scrolling area inside a panel if you can avoid it. If the fifth item hides under an edge, make a compact row.

## Check that it works

Click through the main task with a real browser: add, remove, undo, finish, reload. Test with the keyboard. Run an accessibility check. Look for sideways overflow from 320 to 1920. Fix what you find before you show it.
