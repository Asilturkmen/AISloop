# Kilnbook • studio notebook

## Before the build

My first idea was to keep the shelf. People already know how to leave a pot on one and Mina can recognise a piece across the room. I want that kind of recognition on the laptop, with an answer to the question the physical shelf can't answer. Which of these can go into this particular firing?

I compared two drawings in my head.

1. Two wide lanes, one per kiln, running from today to pickup day. Work appears in batches, with a narrow strip of unassigned pieces below. This gives a good answer to “when can we next fire?” but makes Mina read a lot of little entries to match a real pot to a load.
2. Stand in front of the shelf with a single open load sheet on the right. Four pieces sit on each long ledge. Every addition makes that piece disappear from the shelf and appear, recognisably smaller, on the sheet. Turn the sheet over to see the other kiln.

I picked the second. Mina is working with physical things. The point at which she picks one up is also the best time to catch a mismatch. The member can get a much better answer to the timing question from a personal view of those same pieces.

## The picture I want

A warm pale page, a small vermilion maker's mark and Kilnbook in dark type. A short navigation line and a fine rule. Below it, “Waiting shelf” in quite large book type. Across the first ledge, a wide cream bowl painted in cobalt, a mossy mug, a honey-coloured vase and a small painted cup. Daylight, little contact shadows, a lot of difference in outline. The ledge is one continuous stroke across the page. The labels beneath it are small, practical and easy to scan. A small warning in place of one of the add buttons.

The right third is one light sheet. Two kiln tabs, a pen drawing of the equipment, the firing type in big type, the cone written out, short capacity marks, then a manifest of little pots, names and remove controls. One broad red-orange button at the foot. I want the colour in the pots to beat almost everything else on the page.

On the phone the same piece gets its own space. Its next useful date and its progress from shelf to pickup belong right beside it. An empty account should make registering the first pot feel like the natural thing to do.

I plan to draw the pottery as live vector artwork from shape, surface and pattern choices, so Mina and a member see the same identifying mark at several scales. I'll draw the kiln too. No generated picture prompts so far.

## Render notes


### 01-first-board.png · 1440 × 900

My eye went to the blue bowl first, then to the kiln drawing. I like how different the silhouettes are and that the sheet reads as a single object. This is much closer to the picture I wanted than I expected on the first pass. I'm keeping the large composition.

The top row has a lot of air above it, especially over the bowl. The little pots in the load list look bottom-heavy against the text, especially the blue bowl. I can also see a brown sliver down the right of the big striped bowl. I want to check the smaller laptop before changing the spacing. Chromium reported two cross-origin failures on the local font preloads even though the type looks right. First change is tiny, removing both preload tags and keeping the local CSS faces. No art changes yet.


### 02-small-laptop.png · 1280 × 720

The same composition still fits. The action ends with roughly 70px to spare, and all eight visible pots have labels. The gap above the first row feels right here. The list pots really are low. The small Lagoon bowl almost rests on the divider. The preload errors are gone and the text is unchanged. I'll keep this laptop spacing and lift only the list art, by an amount that depends on how tall each shape is.

### 03-noras-phone.png · 390 × 844

I like the bottle and being able to see the next piece starting below. But I read “Loaded” twice before I found what Nora is most likely to want, a little date all the way down on the right. The date has about the same emphasis as a filter. “Loaded for the Wed, Jun 17 firing” also sounds like a template. The cream label in the picture and the step below the title are competing to say the same thing. I'm going to change the hierarchy here, not just scale up the text. Holding this frame while I check how the other states read.


### 04-hold.png · 1366 × 810

The worst break on this screen is “Cone” at the end of one line and “06” on the next. That's exactly the distinction this product is supposed to make easy. The piece and the dismiss control are both louder than the problem. I want the two codes next to each other, in much bigger figures, with an explicit reason for blocking this load. I'll move initial dialog focus to the title so the keyboard ring appears when tabbing to a control, rather than opening with a bright blue ring around the X.

### 05-first.png · 375 × 812

The three pots look good together. I didn't see anything I wanted to change about their arrangement. There is almost a third of a phone empty at the bottom. The page title is also noticeably smaller than at 390px. I'll keep the 36px title through 375 and lower this little composition a touch.

### 06-ready.png · 390 × 844

“Ready” three times, “shelf B” once and tiny. The green ready dot and the orange last step look as if they're telling me different things. I'll use a single green completion treatment, give the shelf number the same prominence as the estimated date, and remove the extra sentence that just says it’s ready again.

### 07-added.png · 1280 × 800

I was glad to see the shortened third shelf and the bowl appear in the load. I didn't realise the new bowl would sort to the top here, since my click handler scrolls the list to the bottom. It happens to work when all five fit. On a shorter laptop, that can hide the very piece I just added. I'll give additions a stable place and scroll them into view. Visually I want a small, temporary mark on the actual new row too. The toast by itself draws the eye quite far from the change.


### 08-date-first.png · 390 × 844

This is a useful bad frame. The first card is far clearer. Moving the estimate up by about 300px, from 14px sans to 29px book type, let it sit beside the bottle, and I like that pairing. Then I saw the bottom of the screen. The second card is split in two, the little progress labels are crushed and the bowl has shrunk. I gave it a “shelf” class for its status, which picked up Mina’s grid. I'll scope the status to the member cards. There isn't a legitimate second layout here.

### 09-compare.png · 1280 × 720

The digits now read as a pair. This is the change I wanted. The warning is a little wordy considering the two buttons already tell me what to do. I'll shorten the explanation to one specific reason. No more changes to the scale of the dialog.

### 10-checked.png · 375 × 812

I saw “Shelf B” immediately. I like the ochre on green. I count six ticks including the pickup button, which is a bit enthusiastic. I'll keep one on the final step and one in the action, with filled dots for past stages. No layout change.

### 11-clicked.png · 1366 × 768

The real click works. List pots now lifted by 0–13px according to their profiles. I can see the bowl in the first row and the five short marks above it. The peach highlight is too square and the remove icon is right on its edge. I'll give that highlight its own inset and round it slightly. The new bowl stripes are visible here only at thumbnail size.


### 12-cards.png · 390 × 844

The second card is fixed. I can now see the date above the bowl at a glance, and it's a noticeably different outline from the bottle. I don't want to shrink the cards any more. The one thing that gives me pause is that a date for an unassigned pot could sound like a promise. I'll distinguish the tentative slot more clearly in its caption and make sure it advances once that load starts.

### 13-narrow.png · 1024 × 768

Three per ledge seems comfortable. The new stripes taper evenly and the sliver I saw is gone. Nothing I'd change here visually. The alert has moved to the second row, so keeping the count next to “On hold” is worth it.

### 14-firing.png · 1440 × 900

There are five pieces. I see four and a few pixels of a fifth underneath a rule, with nearly 70px free below the sheet. I did this to myself with the 31vh height limit. I also can't tell which member owns the last pot without scrolling a scroll area that is almost invisible. Bigger structural fix this time. Use the remaining height for the fifth and design a compact, single-line version for six to eight. I'll get rid of the scrolling inside the manifest.


### 15-register.png · 375 × 812

The bowl updates in its space beside the choices and the form fits one screen. What bothered me was the value already in the firing field, Cone 6. A member could leave a default there without considering the label. I'll make the choice explicit. One field change, no extra step.

### 16-brief-log.png · 1280 × 800

The floating rows look a little lost with no shelf, though I'd keep this view quieter than the work surface. Both status indicators came out beige. I also know that one of those three pieces has already been collected, so “Ready for pickup” across the whole load is imprecise. I'll make the status specific to the batch, show how many still need pickup, and use the green from the member screen. I'll take a little height out between the records.

### 17-empty-kiln.png · 1280 × 720

This one made me notice how much I rely on knowing that the small arrow next to Stoneware changes a programme. When the kiln is empty is exactly when I can make that change. I'll add the option in words in the empty space. The rest feels about right.


### 18-full.png · 1280 × 720

Eight visible rows, every member initial, and the orange action. The single-line treatment at 34px feels appropriate even though I wouldn't want the whole app this dense. The kiln drawing is close to the top rule and the tall bottles nearly touch the list dividers. A small trim to the drawing and the 37px thumbnails on short screens should buy a little air.

### 19-fitting-five.png · 1440 × 900

The fifth pot is all there, with the action still visible. I don't see anything else to change in the layout. Seeing the five capacity marks once the kiln has started does make me wonder if the space for three more is still usable. Once firing starts I can trade that for the actual firing date and load number.

### 20-small-phone.png · 320 × 640

The long name fits. I expected clipping in the progress line and didn't see any. There is a green zero beside Ready, which makes little sense. I'll reserve that colour for a positive count. No need to change the card at this width.


### Interaction checks after 20

I ran scripted actions and DOM measurements here without viewing any frames. The first run expected the newest pickup shelf C and found an older pickup on B first. My sort was reversing the piece IDs instead of using the unload order. The next run found an actual broken member switch. A field called id was masking the form's id in the submit handler. I fixed both and got the flows through. The width test still flags the little connecting lines between progress steps and a few pixels of overhang from my negative end margins. I'll measure the labels separately from the lines.


### 21-cooling.png · 1280 × 720

The load number and start date suit Kiln 2 much better than spare capacity. The firing sheet is quiet enough to leave the orange action obvious. I'm keeping that change. The little teal dot on the tab probably means very little before I select it. I'll give both tabs the full status in their accessible names and tooltips.

### 22-all.png · 1360 × 820

I can see the clay column wandering right as soon as the badge text gets shorter. The full list has a lot of width and doesn't tell me where to go to find a piece. I'll give this a fixed column grid and use that spare space for the location, such as Kiln 2 or Shelf B. Cooling and ready are also identical greens here. I'll take cooling toward blue. This is a small redesign of the list.

### 23-new-member.png · 390 × 844

It feels like a little shop window, and I like it. The extra room at the bottom feels fine to me now. No change.

### 24-held-member.png · 375 × 812

“Check your clay” tells Ben to do something. The next sentence says Mina needs to do it. The title almost runs into the cup, too. I'm going to use “On hold” and give the member the specific reason. A copy fix should solve both problems.


### 25-transfer.png · 1280 × 720

I paused the bowl 80ms into a 340ms move from the actual shelf button. It's recognisably that same piece over an empty slot in the new row, but it's flying right through the painted cup. The upper gap that initially seemed so generous would be useful here. I'll lift the midpoint of the trip by roughly another 65px on a desktop. This still frame says something about the path, very little about whether 340ms feels right.

### 26-reduced.png · 1280 × 720

With reduced motion the bowl appears in place immediately. I can see it's in the load, but the background mark was also lost when I turned off animations. I'll keep the peach fill briefly, with a timed removal and no animation. I want the same attention cue in both modes.

### 27-member-date.png · 390 × 844

I see the little green 1 now without it taking over the screen. The estimate, actual firing day and tentative day for the unassigned bowl are separate. I briefly considered changing the date to a different typeface, but I'm happy with the date and piece name having the same voice. No further visual changes here.


### 28-list.png · 1280 × 768

The clay column is straight now and I can read across from a mug to its shelf. The new location is more valuable than the space it replaced. The colour difference between cooling and ready is quiet but visible. No change.

### 29-confirm-fire.png · 1280 × 768

This is readable. I'm less comfortable with “Start firing?” above an actual picture of an electric kiln, followed by a paragraph explaining that this doesn't start the kiln. I should have caught this earlier. I'll call the action “Mark as firing”, matching the later “Mark as cooling”. I'll shorten the paragraph while keeping the confirmation about the physical load.

### 30-ready-phone.png · 390 × 844

One tick at the end of the progress line is enough. The image, the location and the action feel like a complete little pickup ticket. No further change.

### 31-on-hold.png · 360 × 760

On this narrow screen the two codes stay side by side. Ben can see the reason without getting the controls that let Mina reassign his cup. There is a lot of beige behind a small piece, but the different pieces need the height and I like the breathing room here. No change.


### 32-delay.png · 1280 × 720

I added a pencil beside the estimate. Mina can now change it for the whole load and write one short note when things slip. The little note ends with “pieces o…” on the sheet, which is unfortunate since the time is in the next few words. I'll allow the note to wrap, keep the whole thing available by clicking it, and shorten the example.

### 33-delayed-phone.png · 390 × 844

This is closer to the WhatsApp answer I wanted. Nora sees Sunday and Mina's note on the bottle, while her waiting bowl now points to the following Wednesday. No extra inbox. Cooling is blue on the laptop and still orange in the progress line. I'll carry the blue through to this stage on the phone.

### 34-arc-transfer.png · 1280 × 720

Same pause at 80ms. The bowl now travels just over the flowered cup rather than straight through it. The route is a curve with up to 104px of lift instead of two straight segments. This reads better to me. I don't want to put the whole shelf in motion at the same time.


### 35-board.png · 1440 × 900

Back to the first viewport. The top ledge is 12px higher, the blue brush marks read cleanly, the list drawings sit in the middle of the names, and the date is editable. The third ledge just meets the bottom edge. I prefer this to shrinking everything until the last labels fit. The board still looks like the first drawing. No further change.

### 36-hold.png · 1280 × 800

The paragraph is shorter, both cone codes stay intact and the main action repeats the destination. I don't see a visual issue to fix. This is the failure frame I'd keep next to 04.

### 37-added.png · 1280 × 720

The highlight now reaches a little beyond the text and remove button. All five pieces fit above the action and I can see the returned space on the shelf. This URL holds the message and mark in place for a photograph. A normal click gives temporary feedback. Nothing else to change here.


### 38-my-pieces.png · 390 × 844

This is the phone frame I'd put beside 35. I can spot the Fern bottle from Mina's manifest, tell when it should be ready and still see that Nora has a different piece on the shelf. I didn't find anything to change.

### 39-moved-pickup.png · 390 × 844

The blue line and Mina's one-line note now fit without pushing the second piece down. I'm happy with this. The exact time in the note is especially useful. The date remains an estimate until the piece is marked ready.

### 40-edit-time.png · 1280 × 720

The word “piece” sits alone at the end of an intro that already contains “piece”. I'll replace the sentence with “Members will see this update for Kiln 1.” The native date input shows a numeric date here, unlike the written dates everywhere else. I prefer to keep the browser's date picker.


## Where I stopped

I saved 40 frames. The last pass after the one-line copy edit was a scripted Chromium check, with no further visual inspection. It exercised clay holds in both directions, an unknown label, reassignment, loading, undo, the two kilns, the member switch, firing, cooling, a changed estimate and note, pickup and undoing pickup. I also checked keyboard entry, Escape, reduced motion, and document and component widths in 17 scenes at 15 sizes. The checks passed. I verified that every numbered file has an entry with its actual pixel dimensions.

I didn't use an image model. There are no image prompts or rejected generations. The profiles, handles, brushwork, shadows and grain are in art.js. The kiln, portrait and maker's mark are drawn in SVG. I wanted to be able to change the finish on a member's pot without asking for the same photograph again.

If you only compare a few frames, I'd use 03, 08 and 38 for the phone, 04 and 36 for the warning, 14 and 19 for the fifth pot. The laptop's opening composition changed surprisingly little between 01 and 35. The member's answer moved almost the full height of the picture.

## What I'd still change

I'd test recognition on a shelf of fifteen similar unglazed bowls. I gave myself beautifully different pots. A real studio won't always have that luxury. I'd try a short matching code on a physical shelf ticket and in the app, and let the member attach a photo. I'd watch Mina identify ten real pieces before spending more time on the glaze drawings.

I'd also try the board with a day's worth of work, with Mina standing up, looking back and forth between the screen and a physical piece. In particular, the quiet chevron means “inspect” and the plus means “load”. I don't know if that's clear enough at arm's length. I haven't tested this with a potter.

The timetable is an invented weekly plan. Eight spots are an easy proxy for a load in a demo. A platter and an espresso cup clearly don't cost the same shelf space. For real use I'd work with Mina on physical fit and traceable clay and glaze records, including what to do when the label is missing or the record is wrong. The prototype only catches conflicts among its recorded values. It has one shared state inside a tab and no connection to studio equipment or other devices.

## Which earlier habits I didn't follow

- I compared two compositions in words. I never rendered the two-lane timetable. That means I didn't judge the alternatives under the same conditions.
- I said I work on the repeated unit first. Here I drew a whole family of pots, the kiln, and much of the interaction before I saw even one row in the browser. I got lucky with the shelf. I paid for it in the small pictures and the clipped fifth row.
- I didn't make a substantial first revision to the desktop layout. I liked the first frame enough to leave it alone. My large revision happened on the phone, where I'd initially buried the answer despite identifying it in the brief.
- I didn't do a greyscale pass, cover the name, compare multiple typefaces in the browser or replace my best artwork with deliberately ordinary examples. I put much more time into checking actual populated states.
- I described judging motion by feel. Here I could inspect stills at chosen points, check the endpoints and test reduced motion. I didn't experience the transition in real time on the studio laptop. The 340ms timing is still a judgement call.

