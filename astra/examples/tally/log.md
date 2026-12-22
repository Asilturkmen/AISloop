# Tally · working notes

## Before the build

My first picture was a sunny yellow piece of paper on a warm white desk, a very big number, and a little rubber-hose character running off with an invoice. The job of that number would be to tell me what I can keep. I want the feeling of crossing a chore off a list.

I weighed that against a straight inbox, with the oldest overdue bill shouting for attention at the top, and a greeting with separate panels for money and tasks. The inbox put the worst news first every morning. The separate panels felt like the start of the four-box dashboard. I'm going with a single ticket. One half does the subtraction for me, and the tear-off end tells me who needs a nudge and what I forgot to send. A live invoice list underneath lets me check the story.

Picture of the finished screen in my head — a small black tally mark struck through with red beside a weighty wordmark. Three quiet links across the middle and a little drawn face at the right. Big, friendly morning greeting, black New invoice button. A wide butter-yellow ticket with little half-moon cuts, dotted perforation, big black take-home amount on the left and a grinning coin running with a loose sheet of paper across the middle. Two short errands at the right. Below that, a plain ruled list with small colour illustrations of the work, dates, status stamps and amounts lined up. On the phone the ticket tears horizontally, with the errands below the money. The same pieces of paper should turn up when writing and sending a bill.

I'm choosing Bricolage Grotesque for the big type because the slightly odd shapes and quite compact heavy letters should work with ink drawings. I want to see how the numerals look in it. DM Sans for reading and controls for its open counters and distinct, clean small letters. The palette comes from stationery — nearly black pen, warm uncoated paper, yellow memo pad, a vermilion correction stroke. Small amounts of mint, lilac and blue to help find a job by sight. I want late to be easy to spot without turning the page red.

I'll draw the character, portrait, job icons and accents directly in SVG. No image prompts so far. I'll use project titles, role labels and example.com addresses as sample invoice data so there are no claims about actual customers. Sending will be a local simulation, with an inspectable record.

## Render notes

### 01 · home, 1440 × 900

The coin looks much happier in the browser than it did in my head. The whole fourth row lands just inside the screen. The actual problem is the ellipsis after “8 days …” which loses the most important word in the task. Also the 3 and the comma feel glued together and the double o in Good is a little tight. Small edits — put the recipient role in the reminder line, protect the time from truncation, ease the tracking on the big type. Keeping this structure.

### 02 · home, 390 × 844

The horizontal tear works. I like how the little project drawings line up under it. The Last 30 days control gets too close to the star over the coin. There's room below the calculation. The fixed tabs eat part of the third row. Small change — nudge the coin down a few pixels and pull a few pixels from the errands. I’ll leave the partial row as a scroll cue. Need to check the longer afternoon greeting and longer dollar figures.

### 03 · draft, 1440 × 900

The taped-up preview and form end at almost exactly the same height. I like that the number beside the title is quiet. The two calendar buttons feel a bit mechanical but they work and I want the system picker here. The lonely grey × beside a single row looks like an unavailable action. Small change pending — hide that until there’s a second row.

### 04 · new invoice, 390 × 844

The form is readable and all the required inputs fit. The sticky action bar slices through Sender & payment details at the bottom. The page also loses all the colour when the preview disappears. Medium change — move that link to an accessible spot, put a way to peek at the paper on this screen, and use the yellow as a cue for the preview.

### 05 · reminder, 1440 × 900

“Thanks” is chopped in half at the bottom of the textarea. If I were nervous about sending this I’d want to see exactly how it ends. The invoice beside it is clear and I’d keep the quiet tone controls. Medium fix — resize the field to the message, and make the default nudge shorter.

### 06 · reminder, 390 × 844

The subject ends in “Podcast sou” and that same message now hides a whole paragraph. The attachment and send buttons are well separated. Small copy change to use the invoice number in a shorter subject, plus the resizing from 05.

### 07 · bad address, 390 × 844

I notice the warm red immediately. Nothing has shifted out of reach. The error is two lines telling me to check the address without telling me which bit is missing. Small change — give an example of a complete address. The message needs the same full-height treatment as the reminder.

### 08 · invoice list, 1440 × 900

Six rows and the filters fit nicely. The amount line is easy to find but “outstanding · overdue” could be read as two amounts to add together. I’ll make the relationship explicit. Small wording change.

### 09 · sent, 390 × 844

The mint stub feels like a real finish. I like the envelope wings. There’s spare space after the receipt and I don't mind it. No layout change. I do want the saved-message link to stay clear about local delivery.

### 10 · empty home, 390 × 844

A bad first impression. Saying “All caught up!” when I’ve just joined feels silly, and the second New invoice button is behind the bottom bar. Three zeroes aren't pulling their weight either. Bigger change — use the ticket to help me start a bill, with sender and tax settings on the stub. Lose the duplicate button and the false congratulations.

### 11 · home again, 1440 × 900

The recipient and “8 days late” fit now. The number is still compact but I can see space between the digits. The bottom of the right shoe almost touches the shadow. That looks right for a running step. No change.

### 12 · home again, 390 × 844

This works. The motion lines almost kiss the date control and the subtitle of the third invoice is hiding just under the tab bar. I’ll try a small tightening of the list and ticket on this phone size so the third amount and status make it in together.

### 13 · welcome, 390 × 844

The button lands right under the explanation now. There's less yellow below it and the two setup rows feel useful. The dotted box runs into the tab bar along its lower edge. Small vertical padding trim planned.

### 14 · draft, 390 × 844

The little yellow Preview control gives this page a family resemblance to home. Sender details are no longer obscured. I see a gap where the remove control would go on the item row. That’s intentional so the fields stay put when I add another. No change.

### 15 · reminder, 390 × 844

The complete note including Sam's name is visible. No clipping, and the small line about demo delivery fits below the button. No visual change.

### 16 · address correction, 1440 × 900

The example makes the missing .com obvious. Seeing “art@example” in the paper as well made me wonder why a mistyped delivery address should change the invoice itself. Medium behaviour change — separate the delivery address from the billed contact on the paper. Also give the due date in the email its own sentence to avoid leaving just “4, 2027.” on a line.

### 17 · phone list with recipients, 390 × 844

I tried showing the client instead of the invoice code on mobile, since the question is who owes me. Both lines showed up and made all my spacing work moot. I’d accidentally styled every adjacent span inside a project. Small selector fix to keep the role alone. The failed tax capture after this was my script passing a zero-width viewport. It produced no image.

### 18 · reserve editor, 1440 × 900

The live subtraction in yellow reads very clearly. The explanation above it is a bit quiet. Small change to bump that copy one pixel. I’m keeping the distinction between estimating and moving money.

### 19 · late invoice, 390 × 844

The dates and payment actions are fine, but the print control is sitting alone high up on its own row. I’ll move it down to live with the paper on phones. Small rearrangement.

### 20 · home, 390 × 844

That recovered a lot of space. Three complete rows, all their client roles and all three badges now fit. No more changes to this arrangement.

### 21 · one-page invoice in the exported message

I went beyond the first local send plan to make a useful file. This is the page image from the actual exported PDF at A4 proportions. The title, sun strokes, money and line up to the total all read well. Lots of white space under one item is fine here. No change. The mail attachment is an image PDF, with browser print available for selectable type.

### 22 · fourth page of the 40-item export test

The last two lines, total and note make it to the last page. The invoice number and page count are there. A couple more rows might have fit on an earlier page but I like keeping the end together. No change. Also parsed the email, matched its attachment byte for byte to the separate download and checked both page counts with Core Graphics.

### 23 · all invoices, 390 × 844

“Including” cleared up the meaning of the amounts. I can see almost six invoices. The last badge is tangent to the tab bar again. Small change — use the same row density here as on Home.

### 24 · clients, 390 × 844

The amounts sit a little far from their names and very close to the Invoice buttons. The list is still easy to scan for who owes me. Small change to left-align the amounts in their column with a consistent starting position. Keep the two-line contacts roomy.

### 25 · welcome, 1440 × 900

The big empty area reads as a space for future invoices. The green tick on a flying envelope feels like a strange choice for “no invoices yet” now that I’ve seen the receipt. Small art change — draw an empty file folder for this spot.

### 26 · sent with export, 390 × 844

The download sits close enough to the receipt that I see how it belongs to it. “View message” is a little small for tapping. Small change to the hit area. No further change to the receipt itself.

### 27 · in-progress new invoice, 1440 × 900

I wanted the collected views to follow the same new bill through the correction and receipt. Two lines of work show off the multiplication better than the single item in the original draft. It pushes Sender & payment details right to the browser edge. Small change — tighten vertical gaps in the form by a few pixels each at laptop widths.

### 28 · correction, 390 × 844

The full subject, body and error fit. I particularly like having the payment amount and due date on their own line. No changes.

### 29 · receipt, 390 × 844

It matches the correction, right down to the client, project and amount. The larger hit area also adds a bit of space between the links. Nothing else jumped out.

### 30 · large-balance stress test, 390 × 844

The extra digits fit and the tax calculation has its own room under the picture. The upper motion stroke is too close to the date control in this case. Small change — put the runner a few pixels lower specifically when that calculation runs wide.

### 31 · narrower phone, 320 × 680

I can read the task labels and the date control. At this size the runner is pretty tiny. It still has a clear silhouette and I’d keep it. No change.

### 32 · late invoice revisited, 390 × 844

The two main actions come much earlier. Print now sits just before the taped paper, where I’d expect to find it. No change.

### 33 · first use revisited, 390 × 844

The folder looks like it’s waiting for something. I like it a lot better than the envelope here. Bottom corners and the entire dotted box are visible. No change.

### 34 · manifest check, Home

The desktop shot keeps the big subtraction and all four invoice states together. I can see the full reminder line. No change.

### 35 · manifest check, phone Home

The amount, both errands and three rows still fit with the bottom navigation. No new problems. No change.

### 36 · manifest check, New invoice

There's a little breathing room under sender details now. The two columns feel balanced and the totals read across from one to the other. No further change.

### 37 · manifest check, address error

I checked the consequence of fixing just the address. The number matches the form and the typed message survives. Visually the error is still one line. No change.

### 38 · manifest check, delivery receipt

No difference I can see from 29. No change.

### 39 · manifest check, overdue

I gave the sample invoices different terms to keep their issue dates in a sensible order. This one now shows a week between issue and due date. The copy, amount and button labels fit. No layout change.

### 40 · manifest check, reminder

Seeing the whole email with the invoice beside it feels much calmer than the clipped message in 05. The red late count has enough contrast to pull my eye without drowning out the amount. No change.

### 41 · manifest check, blank workspace

I like how the little quiet folder and busy coin balance each other. A wide empty list is a lot of white but the single prominent button tells me what to do. No change.

## Checks and files

The last eight images, 34 to 41, follow screens.json in order. All 41 screenshots have their own entries. The pictures are original SVG paths, including the small folder I added after seeing the empty state. I made no image-generation requests, so there were no prompts or rejected generations. Both font files and their licences are local.

I used the supplied headless Chromium. I exercised the two requested sizes with real input, including creating a client, correcting a bad address and due date, adding and removing items, using a fractional quantity, leaving a draft behind, coming back after a reload, sending, changing tone on a reminder, undoing a payment and changing the reserve. I also measured 12 routes at 16 widths. The extra width checks found a small overhang on the remove button and a crowded period selector. Fixed both. The 390 × 844 checks used a browser viewport, not a physical phone.

The totals come from the bills. Sample recipients use roles and reserved example.com addresses. I chose USD, a 14-day default due date, an editable 25% planning reserve and a three-day pause after a reminder. Delivery is simulated locally. The downloadable .eml contains the composed message and its invoice PDF. I didn’t send mail to anyone.

## What I’d still change

I’d test the phone editor with a real on-screen keyboard and someone entering a long translation job. I’d try letting people save their own reminder wording, especially the greeting and sign-off. I’d also give the exported attachment selectable text like the print version and test the draft handoff in different mail apps. For a live product I’d want an actual delivery receipt and a way to recover bounced mail.
