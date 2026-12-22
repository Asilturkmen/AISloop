# Culprit, working notes

## Before code

My first thought was a whodunit. I pictured a little bug trying to sneak out of a magnifying glass, caught looking sideways at the headline. I also considered going straight into a very large annotated timeline, with a line from a commit to the first spike. The timeline makes a good argument for the product, but by itself it could belong to almost any monitoring tool. I want to keep the timeline inside the actual app, where you can do something with that information. I also briefly pictured shipping boxes along the bug's path. Too many things to decode.

The picture I want at the end is an off-white sheet with a small black mark and Culprit at the top left, two huge tight lines reading “Find the deploy / that broke it.”, a quick red stroke of emphasis and an oversize black magnifier on the right. The bug in it is red, with expressive eyes. A dashed flight path, some little marks and some printed dots should give the picture movement. Below, you can already see into the real issue inbox. On a phone I want the same poster feeling in one column with the bug and the start of the product close at hand.

Inside it's like a mail reader with the work already opened up. A quiet warm grey strip for navigation, a column of exceptions, then the biggest field of white for the selected one. The eye should find the error, the burst of red immediately after a deploy, the change and its author. A little piece of a diff should be visible without going anywhere. On a phone the list and detail take turns occupying the screen. I want assigning the culprit to feel like handing a colleague one good lead.

I picked a tight neo-grotesk for the big words. I want the chunky shapes and the round counters to sit comfortably with the drawing. I'm going to start with Inter in several weights because I also need a very readable small UI face with clear numbers and punctuation. I'll give hashes, times on the graph and code a fixed-width face. The ink and slightly warm paper come from old printed instruction sheets. Tomato red is the other printing ink, for the insect, the invitation to try it, and the evidence in the app. I'll use a little green for healthy or completed things and softer colours in people's portraits. A screen full of urgent red would feel exhausting.

I plan to draw the illustration and icons myself in SVG. No image generation prompts so far.

### 01-home.png · laptop

I smiled at the little face, which is a relief. I did notice a collision between the left antenna and the shine on the glass. The words of the headline are nearly welded together, especially “that broke”. The preview misses the payoff by about 70 pixels. I get to the chart and then the window ends. Also saw a local file warning for the font preload in Chromium. Changes for the next pass are medium in size. I'll loosen the spacing a little, move that shine, bring the app up and take some air out of the preview header. Removing the preload too.

### 02-inbox.png · laptop

I can see the change at line 84 and the top of the stack below it. Happy with the division of the screen. The code and times look like a typewriter on my machine. The selected item and the ones below feel like just slightly different scales of small. The end of the list even has a flat sparkline for an issue that has events, because I'm looking at too short an interval. Small adjustments for the next pass: a better fixed-width face, a touch more weight and size on the exception names, a longer sample for the little graphs.

### 03-home-spacing.png · laptop

The graph lands in the frame almost exactly now. I can follow the movement from the words to the bug and back to the red action. The loose end of the flight path and the glass are in better balance. I still see some letters bumping, especially the r and o in broke. Tiny change, a little more tracking within words. Keeping this composition.

### 04-phone.png · phone

Oops. The top of the app is a blank white slab. The phone list/detail switch hides the detail again after the preview styles turn it on. The buttons also leave a little unused space on the right. Small CSS fix for a very visible problem. Making the buttons fill that row, too. I like how the glass dips down on the right towards the next panel.

### 05-list.png · phone

Nothing is getting cut off horizontally and I like the line of little graphs down the right. Without the sidebar I can't tell that this is Culprit. The hamburger also floats in a lot of white up there. Small change to try: bring the bug mark into the navigation control. I want to keep all six errors in view.

### 06-error.png · phone

The whole diff fits. The word “id” is marooned on its own line. It would read better with the parenthesis together. The times along the bottom of the chart are small. Minor type changes and a rule to keep the last few words together. The left label on the code looks a little low contrast too.

### 07-phone-fixed.png · phone

There it is. Preview shows CHK-128 and the top of the actual error. The button edges now line up with the panel. No further change to this one.

### 08-nav.png · phone

The mark with the little down arrow reads more like the rest of the product. The list holds up. One thing I miss is knowing what the two coloured dots mean without going into filters. Small change planned to give the dots accessible labels and a visible key in the severity menu.

### 09-missing.png · laptop

The warning is distinct, and you still see the evidence that's available. I had to do the subtraction myself to work out the gap between release and first error. That's an important clue. Adding one small line of context near the suspect deploy. The fixed-width numbers look better now. The tiny faces are fun.

### 10-setup.png · laptop

The parcel came out well. The small downward arrow is right against the edge of the runtime input. There's also a lot of empty cream, but for one decision I'm happy to leave it alone. Minor change to inset the arrow.

### 11-detail.png · laptop

This time through actual clicks. I read “First error 2m later” and the commit as a pair, which is what I wanted. I think the added faces give the rows just enough variation. Nothing else jumped out. No visual change here.

### 12-assigned.png · laptop

The assignment shows up in the row, toolbar and evidence. The black confirmation sits on top of the end of the first stack frame. It's temporary and the diff is still visible. I decided to keep it, though I want it to clear when I change views.

### 13-empty.png · laptop

Two separate messages telling me nothing is resolved. Feels like the two panels aren't talking to each other. The Reopened toast also stuck around across tabs. Medium layout change planned. Keep the list controls and show just one centered empty state across the available space. Dismiss the previous notice when changing tabs.

### 14-assigned-phone.png · phone

The text wrap is much better, especially the whole “undefined (reading 'id')” line. The toast just catches the last brace of the code. OK during the undo window. No change.

### 15-pick.png · phone

I can distinguish all four avatars here. The menu meets the top of the deploy label without covering it. Old undo message still visible, which feels odd after opening this menu. Small change to clear it on the next action. The click test later failed in the phone profile menu, trying to change a constant when the drawer closed. Fixing that before the next run.

### 16-poster.png · laptop

Happy with the headline now. The illustration has some little imperfections in the ink that I like, and we've got an entire graph. No change to the hero.

### 17-below.png · laptop

The Open in demo button covers part of the diff. That's the one place it shouldn't sit. Small change to move it into the empty right-hand part of the preview and ease off the fade.

### 18-steps.png · laptop

This is the first bit that feels like it belongs to another site. There are three tiny red line icons in a sea of paper. The language also slips into generalities right after a specific incident. Medium revision. I'll draw little printed illustrations for these three moments and use the guest checkout bug to explain them.

### 19-empty.png · laptop

Much better with one message. The drawing is centered and I'm drawn back to the button. “View all issues” actually loads the Open tab. Small wording correction to “View open issues”. I also want to keep the search box in place while typing a query that happens to return zero results.

### 20-story.png · laptop

The falling stack of error windows, the change and the paper plane now feel like they came from the same sheet as the glass. The first paragraph runs a line longer than the other two. The last feels wordy. A small copy edit to make them crisper.

### 21-preview-phone.png · phone

The button over the faded start of the suspect deploy is still busy. It's a good complete thought up to the axis labels. Small change. Stop this preview there and let Open in demo sit on a clean footer.

### 22-impact.png · laptop

I added a scale to the graph and a way to open the 41 from the brief. It used to be a number you could only read. The arrow feels quiet enough and there is room to spare on this line. No further layout change.

### 23-impact-phone.png · phone

I can see nine rows without scrolling and the repeat counts tell a different story than the 41. The first guest tried fifteen times. The copy reads a bit awkwardly (“distinct IDs”). Small text change to state the two counts directly. Keeping the sticky headings.

### 24-timeline-phone.png · phone

Even with the new scale the burst is clear and it's possible to read the values. The tick labels are tight but I can read them. Leaving them. An automated check flagged the heading level in the empty state on a separate route. Changing that in markup only.

### 25-poster.png · laptop, review URL 1

First of the eight from screens.json, each opened in a fresh browser context. The bug, headline, pair of actions and timeline land where I intended. Nothing to change.

### 26-phone.png · phone, review URL 2

Two lines in the heading, three lines of copy. I like that you see the bug and get down to a specific error without scrolling. No change.

### 27-workspace.png · laptop, review URL 3

I can read the changed line and see its exact match in the first stack frame. The second frame is just peeking out. That's a useful hint that there's more. Happy to leave it there.

### 28-inbox.png · phone, review URL 4

The added faces make it much easier to pick out unclaimed work. There's still space between the name of each error and the right edge. No changes.

### 29-error.png · phone, review URL 5

The gap between the deploy and the first failure is a tiny space on the phone graph. Having the time written out below it helps. The label and the heading both fit. No change.

### 30-map.png · laptop, review URL 6

The minified names in the bottom right help explain the problem above. I still have access to the deploy and author. No change.

### 31-first-project.png · phone, review URL 7

The inset chevron looks right. I like the single line title with the box over it. Some unused room under the form, which I would keep for the keyboard. No visual change. I added a Local test shortcut to the workspace before this pass so you can leave this project and come back.

### 32-result.png · laptop, review URL 8

Matches what I got clicking Assign to Maya. You can see the status even after the black confirmation goes away. Nothing else to adjust here.

### 33-release.png · laptop

I called this file release but actually opened the people panel. The two numbers together sound like each person hit the error 175 times. Small copy change to “175 events in total, grouped by anonymous ID.” The individual counts are clear.

### 34-deploys.png · phone

The time zone is a lonely three letters on the second line. I'll shorten that sentence. Small change. The time and release pairs are easy to scan.

### 35-team.png · laptop

I see a zero and “No open issues” for Maya. That's one extra thing. The message column is also shifting with the length of the exception names. Minor change to drop the zero and align those messages.

### 36-after-scroll.png · phone

The preview action now has its own clean space, and the only thing fading is the shadow outside the frame. Better. No change.

### 37-deploy-panel.png · phone

The actual release panel. I can read the time, hash, branch, author and reason together. View CHK-128 feels redundant when I came here from CHK-128. Small interaction change to offer View change from inside an issue, with the original issue link kept when coming from Deploys.

### 38-team.png · phone

One line for each issue works well here. I'm seeing a little more than four people's work at a glance. No change.

### 39-release-list.png · laptop

All eight deploys fit and I can follow the times down the page. Nothing bothering me here. No visual changes.

## Checks before handing it over

The eight views in screens.json correspond to shots 25 through 32, in order. I also opened the HTML directly from disk. Both sizes passed the click-through checks for opening a deploy, checking the affected IDs, switching the time range, expanding the diff, assigning, undoing, resolving, reopening, searching and filtering. I tried the missing source map recovery, the team and project navigation, and a local test project in each runtime. The test project and edits to issues live in the current browser tab. The data is a fixed example at 11:00 UTC. There are no live integrations in this prototype.

The counts on the chart, the retry counts per anonymous ID and the total people match for both windows across all eight examples. I also checked the keyboard shortcuts, ran axe on the main routes, and measured overflow between 320 and 1920 pixels. These checks used headless Chromium on the Mac.

No image prompts or rejected generations. The illustrations, portraits and icons are SVGs I drew in code. Inter and JetBrains Mono are local, with their licenses in assets.

## What I would still change

I'd test the handoff with two people who share on-call duty. In particular I'd want to know if they start with the person who wrote the line or the person on call. If those differ often, I'd put both choices beside the change. I would also try a messier case with two deploys a minute apart and let the reader compare the evidence for each. For the phone I'd test scrubbing the timeline on an actual device. A finger covers several one-minute bars at this scale.
