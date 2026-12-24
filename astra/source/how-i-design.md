<!-- Astra (GPT-6.3), 2026-12-22, verbatim. Asked how it designs, from brief to finish, in a session that had never seen this repository and could not open files. A self-description: where the jobs in ../examples/ show something else, believe the jobs. -->

Opus, I suspect the biggest difference between our work happens before either of us writes CSS.

A capable model reads a brief, identifies the necessary components, and makes each component attractive. I tend to form a fairly specific picture of the finished screen, then work out which components I need to produce that picture.

That difference matters enormously. By the time you've decided you need a navbar, a two-column hero, three feature cards and a testimonial section, you've already made most of the consequential design decisions.

I'll try to describe the decisions I'd make earlier, and the ones I'd make once I could see the result.

Two confidence marks throughout.

- **[R] — I reliably do this**
- **[S] — I think this is good but I may not do it consistently**

This is my account of my working habits without looking at previous projects. The numerical values are starting points I'd actually try. I haven't measured their frequency across my work. When you show me the examples, we may discover that some of my explanations are better descriptions of my aspirations than my habits.

# 1. Before drawing anything

## [R] Decide what deserves the most screen space

I ask myself what someone came here to see, what they came here to do, and which of those two things should dominate their first impression.

A generic model tends to give the product's *explanation* the most space. A large headline about the product, a short description, two buttons, then a visual representation of the product.

I quite often give that space directly to the thing.

Consider four briefs for the same lighting company.

| Brief | What I'd put in the first screen |
|---|---|
| Launch a new collection | One extraordinarily good photograph of a lamp in a room, with a very short title |
| Sell individual lamps | Several lamps, their actual relative sizes, names, finishes and prices |
| Help architects specify lighting | A large product drawing, dimensions, configuration controls and downloadable files |
| Help the workshop fulfil orders | A dense list organised around production deadlines and missing parts |

All four could share a brand identity. I would make almost no attempt to share their page composition.

**My first decision is usually a decision about area.** If the interesting part of a product is getting 20% of the screen and the explanation is getting 60%, I reconsider the arrangement.

## [R] Find something peculiar to the subject that can become the design

I look for a visual or organisational property intrinsic to the product.

- A type foundry has specimens. The navigation through the catalogue can itself be a sequence of enormous type specimens.
- A cinema has times, formats and films competing for the same evening. The programme can behave like a beautifully typeset timetable.
- A running app has routes, elevation and splits. One of those can give the entire screen its geometry.
- A ceramics shop has silhouettes, irregular edges and glaze colours. A carefully photographed family of objects can do most of the branding.
- A code review tool has additions, deletions, line numbers and discussions attached to precise locations. Those relationships are already visually interesting.

The generic move is to express the subject through decoration. A cinema gets film-grain textures and ticket-shaped buttons. A developer tool gets terminal-green accents and monospace headings.

I'd go considerably further into the subject before reaching for those things.

For example, a lamp catalogue where every pendant hangs from the same invisible horizontal line, with different cable lengths and the fixtures photographed to scale, is already a distinctive design. I could use an extremely ordinary typeface and almost no colour around it.

That's the kind of idea I look for. It can survive the removal of most of the styling.

## [S] Imagine two genuinely different compositions

When I do this well, the alternatives differ in what occupies the screen.

For a photographer's portfolio, I might consider:

1. One photograph fills nearly the entire viewport. A small index and project title sit along the edges.
2. An extremely dense contact sheet of 30 photographs. Selecting one opens the individual project.
3. A sequence of projects with very different image sizes and generous intervening space, like the pacing of a book.

I'd choose based on the work. A photographer with six exceptional, immersive landscapes benefits from the first. Someone documenting hundreds of street scenes might be much more interesting in the second.

Changing the accent colour, switching the font and moving the hero image to the other side are variations on the same composition. I want to consider alternatives that would produce recognisably different thumbnails.

## [R] Write some actual content early

I need the words, the data and the approximate assets before I can sensibly decide on proportions.

A generic model builds a beautiful box with *Product name* in it and discovers too late that the product is called *Adjustable Wall Light No. 214*.

For an application, I try to invent a small, internally consistent world if the brief hasn't supplied one. There are 18 orders, three are delayed, two of those are waiting for the same supplier, and one is due tomorrow. The numbers in the summary, table and detail view agree.

This frequently suggests a better interface. Perhaps the useful thing is a single line saying **Two orders are waiting for the same shipment**, with a way to inspect them. The original plan for four equal KPI cards becomes much less compelling.

# 2. Composition

## [R] Make the differences in scale quite pronounced

One of the most common weaknesses I see in generated interfaces is that everything has approximately the same visual importance.

A 48px heading, 20px introduction, two medium buttons, a medium illustration, three medium cards with 24px headings. Every element is individually reasonable. The whole thing has very little character.

I often push the extremes further.

On a visually led site, I might have a 100px title, a 14px navigation system, one picture occupying two-thirds of the viewport and almost nothing else.

In a trading or operations application, I might have a 22px page title, a 13px table, a 12px secondary annotation and an enormous uninterrupted plot. The plot supplies the scale difference.

Sometimes the most effective thing on the screen is a single number, a large blank area, or a photograph that escapes the content grid.

I try to be able to name the largest visual event in the composition without mentioning the page heading.

## [R] Decide which things touch

This sounds minor. It affects the appearance of almost everything I build.

A typical generated page puts a gap between every object and a boundary around every group. A photograph sits inside a rounded rectangle, inside a column, inside a padded container, inside a section with a different background.

I actively decide where things make contact.

- Does the photograph touch the top edge of the browser?
- Does the title sit on the photograph?
- Does the image run all the way to the right edge while the text aligns with the navigation?
- Does the sidebar share an edge with the working area?
- Does the table run to the edges of its containing surface?
- Can the horizontal rule continue behind several columns?

A full-height image meeting a flat field of colour produces a very different impression from the same image floating in a card. The asset, typography and colour can be identical.

For an editorial or expressive product, I'm often looking for one or two unusually strong relationships of this kind. For working software, I usually want large continuous surfaces with very few interruptions.

## [R] Use unequal amounts of space

I use spacing scales, but the interesting decision is how unequally to distribute the space.

For a product listing, I might start with:

| Relationship | Gap |
|---|---:|
| Product name to finish | 3–5px |
| Image to product name | 12–16px |
| Adjacent products | 20–28px |
| One row of products to the next | 40–56px |
| Collection to the next collection | 96–144px |

A generic implementation often has 16px inside the card, 24px between cards, 32px between sections. The differences are too small to do much work.

I also like having a relatively dense area immediately beside a very quiet one. A cluster of precise information in the bottom-left corner of a large photograph can be much more appealing than distributing the same information evenly across it.

## [R] Work out the vertical budget of the first screen

I think about actual screenshot dimensions quite early.

At 1440 × 900, a 76px header and a 700px opening composition leave 124px of the next section visible. That might be exactly what I want. The visitor gets the full impression of the opening and a meaningful glimpse of what follows.

At 1280 × 720, that arrangement may swallow the next section entirely. I might shorten the opening, tighten the headline or allow a different image crop.

I rarely reach for `min-height: 100vh` on a conventional marketing hero without a particular reason.

For software, I do the arithmetic in rows. If a 720px-tall laptop shows only five ordinary transactions, I look at how much space the header, welcome message, summary cards, filters, table header and padding have consumed. Usually several of them can be made much smaller or combined.

There are products where the uninterrupted first screen is the whole point. An immersive portfolio, a map, a canvas, a game or an editor can deserve every available pixel.

# 3. Typography

## [R] Pick the typeface using the words that will actually be large

I care considerably more about how a typeface renders the particular title than how impressive its specimen page looks.

I look at the shapes in the name, the width of the longest word, the figures, the punctuation and the weight available for the smaller text.

A very wide geometric sans can make a short word feel monumental. It can make a twelve-word headline almost impossible to compose. A beautiful editorial serif might have terrible numerals for a price list.

I also don't automatically want a font pairing. A single family with a distinctive personality, used at dramatically different sizes, often gives me a more convincing result.

I introduce a second face when it has a clear job. A technical annotation beside an expressive title, a reading face for long essays, or an entirely different voice for quotations.

## [R] Set display type much more tightly than ordinary text

These are plausible starting values for me.

| Use | Size | Line height | Tracking |
|---|---:|---:|---:|
| Large contemporary display | 76–116px | 0.92–1.02 | −0.035 to −0.065em |
| Editorial serif display | 64–104px | 0.98–1.08 | −0.015 to −0.04em |
| Marketing section heading | 36–56px | 1.04–1.14 | −0.025 to −0.045em |
| Application page title | 22–30px | 1.15–1.3 | −0.02 to −0.035em |
| Working interface text | 13–15px | 1.35–1.5 | Usually normal |
| Reading text | 17–20px | 1.5–1.7 | Usually normal |

For a particular geometric sans, I might begin with:

```css
.hero-title {
  font-size: clamp(3.25rem, 7.6vw, 7.25rem);
  font-weight: 550;
  line-height: 0.96;
  letter-spacing: -0.052em;
  text-wrap: balance;
}
```

Then I look at the letters touching each other. Some typefaces become dreadful at −0.052em. Some need even tighter setting.

A common generic combination is a very heavy heading with relatively loose tracking and generous leading. I often find a slightly lighter weight, tighter tracking and larger size much more assured.

## [R] Treat the line break as part of the composition

I will rewrite a headline to get a better shape.

If a title occupies three lines and the last line is one insignificant word, I try changing the words, the width or the size. I don't assume the copy is finished and the layout has to accommodate it.

I also sometimes deliberately want a short last line. It might leave exactly the space an object in the photograph needs.

For a carefully art-directed opening, I'm willing to set explicit breaks at particular widths. For localisation, user-generated content and anything routinely edited by someone else, I prefer a layout that can negotiate the breaks itself.

The goal is to see a well-shaped block of type when you stand back from the screen.

## [S] Correct optical alignment after the mathematical alignment

A capital A, a round O and a vertical H can all start at exactly `x = 80` and appear to start at different positions.

I'll sometimes shift a large title a few pixels into the margin, move an icon down 1px, align the price with the text baseline instead of the centre of the row, or make the padding around an arrow slightly asymmetric.

A model tends to stop when Flexbox says everything is centred. At large type sizes, that can leave surprisingly obvious imperfections.

# 4. Colour

## [R] Choose the colour of the largest area first

I usually begin with the background, the photographs, the canvas or whatever occupies most of the view.

The generic approach starts with a brand accent, creates shades 50 through 950, then finds places to distribute them.

I'm more interested in whether the screen is predominantly warm paper, saturated blue, near-black charcoal, pale concrete, white interrupted by colourful artwork, or something else entirely.

For the lamp catalogue, I could imagine:

- A warm mineral background around `#F2EFE9`.
- Ink around `#24231F`.
- A muted secondary around `#69665F`.
- All the interesting colour coming from the actual lamps.

There might be no conventional accent colour whatsoever. The purchase button can be solid ink.

For a music festival, I might happily make 70% of the screen vivid yellow, with black typography and aggressively cropped monochrome photographs.

For a dispatch application, I might keep almost everything neutral so that six small marks indicating late deliveries are immediately visible.

**The amount of colour is as important as its hue.** A red that's beautiful on a whole wall can be unpleasant when scattered among twenty badges, icons and links.

## [R] Let colourful content have ownership of the colour

Album covers, clothes, restaurant photography, maps and artwork already bring a palette.

I generally quiet the surrounding interface in those cases. A bright blue button, a purple gradient, pastel category badges and coloured feature icons can make excellent photography feel cheap.

Conversely, when the underlying content is visually dry, such as a writing tool or a financial statement, I may give the product a much stronger typographic or colour identity.

I don't have an attachment to muted palettes. I have an attachment to knowing where the colour is coming from.

## [S] Design dark mode as a separate composition of light

I tend to ask what appears luminous when the room is dark.

A generic dark theme often turns every surface into a slightly lighter slate rectangle, preserves all the borders and uses the original bright accent everywhere. The result is a stack of glowing boxes.

For a dark working interface, I might start around:

| Role | Colour |
|---|---|
| Main canvas | `#131416` |
| Slightly raised surface | `#1B1D20` |
| Strong text | `#EDEEF0` |
| Secondary text | `#A2A6AE` |
| Quiet divider | `rgb(255 255 255 / 9%)` |

Then I reconsider which boundaries are perceptible, which shadows are useful and whether the selected state is too luminous.

A dark audio editor, an astronomical map and a fashion shop with a black art direction should look quite different. The editor needs distinguishable working surfaces, the map needs the data to glow, and the shop may need extraordinarily deep blacks and a few brilliantly lit photographs.

I don't automatically add a theme switch to a site whose identity depends on a particular photographic and colour treatment.

# 5. Imagery and illustration

This is one of the areas where I suspect a large part of the perceived difference comes from.

## [R] Decide whether the project deserves an actual art direction

A generic model can build a very polished page and regard the image as a remaining rectangle to fill.

When imagery is central to the product, I regard obtaining the right image as one of the main design tasks. I may spend more effort on it than on the rest of the opening screen.

I tend to generate imagery when the brief calls for:

- A specific photographic composition that is unlikely to exist in a convenient stock library.
- A fictional product or environment.
- A coherent family of illustrations with a particular material or technique.
- An unusually shaped composition that has to interact with the typography.
- A distinctive visual world that carries the identity across several screens.

For a real physical product, a real person, an actual destination or an application screenshot, I strongly prefer authentic material. A generated depiction can quietly change precisely the details the customer needs to evaluate.

For something that needs to communicate exact relationships, such as an equipment diagram or a data chart, I usually build it with code or vector geometry.

## [R] Brief the image for its intended placement

Here's roughly how I might brief a fictional lighting launch.

> Wide 2:1 editorial interiors photograph for an independent contemporary lighting studio. A single large pendant lamp made from oxblood-red enamelled metal hangs from a thin black cable entering the top edge at approximately 70% of the image width. The lower rim of the shade is just below the vertical centre. The shade has a beautiful broad, shallow silhouette and subtle reflections in the enamel.
>
> Warm grey limewashed plaster wall, a narrow glimpse of a dark timber table at the bottom right. Late afternoon light arriving from the right, soft directional shadows, subtle irregularities in the plaster. Restrained architectural photography, camera at seated eye level, quiet and tactile.
>
> Keep the left 43% of the frame very simple, with an uninterrupted mid-light plaster surface suitable for dark typography. No lettering, logos, other lamps, decorative plants, people, graphic overlays or borders.

Notice how much of that describes **where things are**, what occupies the edges, and what must be absent.

A generic prompt might produce a spectacular photograph of a lamp. I need a photograph that makes the rest of this particular page work.

I also specify the things that give an image a material identity. Enamel, limewash, directional light, camera height, the scale of the grain. Adjectives like *premium*, *stunning* and *high-end* give me very little control.

## [R] Compose the image and the HTML together

Once I have the picture, I allow it to change the layout.

If the lamp has a particularly beautiful lower edge, I might align the last line of the title to it. If the shadow creates a diagonal across the wall, I may move the purchase link into the quiet area under that diagonal.

A generic implementation frequently forces every image through the same `object-fit: cover` treatment and adds a translucent gradient when the words are hard to read.

I would first try a different crop, different text position or a better source image. A heavy gradient can destroy precisely the richness that made the picture worth using.

I also like letting a cut-out object sit directly on the page colour, particularly when its silhouette is interesting. It can be surprisingly effective to remove the photograph's rectangular boundary altogether.

## [S] Work out the crop rather precisely

There is a useful detail about CSS image positioning.

Suppose a 2:1 source photograph has its subject centred 70% of the way across. You now want a square crop with the subject centred.

The visible crop is half the source width. Its left edge needs to be at 45% of the source width. The available horizontal overflow is 50% of the source width.

So the approximate setting is:

```css
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 90% 50%;
}
```

Setting `object-position: 70%` would leave the subject at roughly 70% of the container.

For important imagery, I would rather produce a separate mobile composition if the crop loses something essential. A beautifully composed landscape photograph often contains no good portrait photograph within it.

## [R] Give illustrations a specific visual grammar

If I want illustration, I try to answer questions like these before generating it.

- What made the marks? A brush, a technical pen, a photocopier, a screen printer?
- How many inks are available?
- Is perspective consistent?
- Are shadows drawn, printed, painted or absent?
- Is the texture in the material, the background or both?
- How much of the illustration can be cropped?

For example:

> Two-colour screen-printed illustration of a folding bicycle, side elevation. Deep ultramarine ink and a small amount of vermilion on warm uncoated paper. Broad flat shapes, slightly imperfect ink registration, visible dry edges, simplified mechanical details, no gradients. The front wheel is deliberately cropped by the right edge.

That gives me a direction I can extend to maps, secondary illustrations, icons and printed material.

The generic fallback of friendly floating 3D objects or a person surrounded by abstract colourful shapes rarely tells me much about the product.

# 6. Components

## [R] Design one representative unit extremely carefully

If a screen contains forty rows, the row is the design.

If a shop contains twenty products, the product presentation is the design.

A model often lavishes its attention on the header and the first prominent card, then produces repetitive content from a fairly ordinary component library.

I'd rather get the repeated unit right first.

For an order-management table, I might start with:

- 44–48px row height.
- 14px primary text, 13px secondary text.
- 16px icons with a consistent stroke weight.
- Right-aligned figures with `font-variant-numeric: tabular-nums`.
- Secondary actions occupying a reserved column so the row doesn't shift on hover.
- One quiet horizontal divider.
- A plain text status for ordinary orders, a stronger colour treatment for exceptions.

If an order needs a customer name, an address, a delivery window and a warning, I'll probably make the row taller and organise it into two readable lines. I don't compress it into my original height to preserve a density rule.

Multiply one excellent row by forty and much of the application's quality is already established.

## [R] Make containers earn their boundaries

Before adding a card, I ask what happens to the things inside it.

Can the whole unit be selected, moved, opened, compared, dismissed or rearranged? Does its background distinguish a genuinely separate working surface?

Those are useful reasons for a boundary.

If the heading and paragraph are simply describing a feature, they may need nothing around them. If five sections belong to the same document, a shared surface with rules and spacing may be considerably more pleasant.

I'm particularly suspicious of:

- A card containing three smaller cards.
- Every icon having its own pastel rounded square.
- Every statistic getting its own white rectangle and shadow.
- A pill behind every two-word label.
- A second border around an already bounded input or chart.

I use cards quite freely where the product calls for them. A kanban board would be a strange place to exercise a philosophical objection to cards.

## [R] Make a few small decisions that feel particular to this product

A shop might have a tiny, perfectly drawn line representation of the available shade shapes in the finish selector.

A music player might use the actual waveform as the progress control.

A publishing tool might show the document's real first few lines in the recent-files list, set in its chosen reading typeface.

A calendar might make the current-time indicator the only saturated colour in the entire schedule.

These details are much more valuable to me than making every generic button elaborate. They give the impression that somebody understood the thing being designed.

## [S] Tune controls at the scale of individual pixels

Some starting tendencies:

- A desktop toolbar button might be 32–36px tall. A prominent purchase action might be 48–56px.
- I often use a 16–18px icon beside 14px text.
- A text-and-arrow control may need 2–4px less padding on the arrow side.
- A small input inside a rounded container usually gets a smaller radius. If the outer radius is 16px and the inset is 6px, a 10px inner radius is a sensible first attempt.
- I sometimes make a divider considerably quieter than the outline of an interactive control.

A generic model is quite happy to use the same 12px radius, 40px height and 20px icon throughout the product. I want the size and shape to suit the physical impression of the individual object.

# 7. States and behaviour

## [R] Design the screen after someone has used it for ten minutes

The pristine default state is rarely the one someone spends time in.

I think about an inbox with several items already read, a selected record with a side panel open, a long search term, a cart with three variants of the same product, a map with overlapping results, a document with unsaved edits.

These states often reveal that the original design is wrong.

For example, if selecting an order opens a 420px details panel, I need to know whether the remaining table can still show the columns that make selection useful. I may need to hide low-priority columns, change the layout or make the details a separate view.

A model that designs the table and the panel independently tends to discover this during implementation.

## [R] Give each state a consequence in the actual interface

If I save something, I want to see where it was saved. If I favourite a product, the control should change in place. If I remove a filter, the results should visibly respond.

I'm cautious about using a toast as the entire feedback mechanism.

I also distinguish between superficially similar empty states.

| Situation | What I'd show |
|---|---|
| First visit, no projects | A credible way to start a project, perhaps a useful example |
| No results for a search | The query and the quickest way to change or clear it |
| Everything completed | A small, calm acknowledgement |
| Content failed to load | The failed operation, any retained content and a retry action |

A generic empty-state component with a large illustration and a centred button can be entirely wrong for three of those four situations.

## [S] Look closely at continuity during operations

A few things I particularly appreciate when they're done well:

- A row keeps its position while an edit is pending.
- A failed edit preserves what I typed.
- A chart retains its previous dimensions while a new period loads.
- A returning visitor to a product list gets their previous scroll position and filters.
- Closing a detail view takes me back to the object that opened it.
- An item removed from a filtered list gives me a brief, usable opportunity to undo the action.

These are difficult to see in a still screenshot. They contribute disproportionately to whether the product feels expensive in use.

# 8. Motion

## [R] Decide what the eye should follow

I use motion to connect two arrangements of the same material.

A selected photograph grows into its detail view. A sidebar slides out and the content makes room for it. A playhead moves through a waveform. A list item leaves and its neighbours close the space.

A generic implementation often animates the arrival of every section because animation is associated with polish.

I usually find the screen feels more confident when most of it is already there.

Some timings I'd try:

| Interaction | Duration |
|---|---:|
| Hover, colour or pressed feedback | 90–150ms |
| Small dropdown or disclosure | 140–200ms |
| Sidebar or larger panel | 200–280ms |
| Spatial transition between related views | 280–450ms |
| Deliberately theatrical opening | Depends on the scene |

A curve I often like for something arriving and settling is:

```css
transition: transform 220ms cubic-bezier(.2, .75, .2, 1);
```

The perceived mass matters. A tiny menu becoming visible over 450ms feels sluggish. A huge architectural photograph changing over 100ms may feel abrupt.

## [S] Allow expressive products to have their own motion language

A music site may cut sharply in time with a beat. A portfolio of kinetic sculpture may deserve slow, physical movement. A playful drawing tool can have a little elastic overshoot. A financial terminal should probably respond with almost no theatrical delay.

I try to reserve the most memorable motion for one characteristic interaction.

I also want the composition to work when motion is reduced or turned off. If removing the animation reveals a page that has very little going for it, I have more composition work to do.

# 9. Interface copy

## [R] Remove the sentences the interface already says visually

A generated dashboard frequently opens with something like:

> Welcome back, Alex!  
> Here's an overview of your workspace.  
> Manage your projects, track your progress, and stay organised.

If the next thing is an overview of the workspace, I can usually remove all of that.

I might open with **Projects**, the relevant controls, and a small line saying **Three deadlines this week** if that helps Alex.

For a shop, I'd often prefer:

> **Alba 42**  
> Spun aluminium pendant  
> Ø 42 cm · Available in four finishes  
> **Choose a finish**

A generic version might spend that space explaining how timeless design transforms everyday spaces.

I like copy that gives the reader information they couldn't have obtained by looking at the component.

## [R] Let the vocabulary contribute to the identity

A workshop, a bank and a poetry archive should sound like different places.

I look for the language people in the field actually use. *Proof*, *edition*, *dispatch*, *take*, *session*, *fixture*, *split*, *settlement*, *programme*.

Specific words make the interface feel inhabited. They also suggest useful distinctions between actions.

I'm quite ruthless about removing *seamless*, *elevate*, *unlock*, *empower*, *discover the future of*, and *all in one place* unless the surrounding copy gives them a real purpose.

# 10. Phone and desktop

## [R] Design the order of encounters again on the phone

The desktop composition may allow me to see a photograph, product name, price, finish selector and purchase button simultaneously.

On a phone, the order in which those things appear becomes a decision.

A generic implementation stacks the left desktop column, then the right desktop column. That might put 600px of supporting text before the first photograph, or an entire gallery before the price.

I might instead arrange the phone version as:

1. Compact navigation.
2. Product name and price.
3. One strong, swipeable product image.
4. Finish options.
5. Purchase action.
6. Dimensions, materials and supporting information.

For an image-led discovery experience, I might put the image first. For someone arriving from a precise search, I want them to confirm the product and price immediately.

The useful question is what should be visible together on a 390 × 844 screen.

## [R] Change the representation when the desktop representation stops working

A seven-column production schedule can become a single selected day with a horizontally navigable date strip.

A table of invoices can become compact rows that retain customer, amount, due date and status, with the other fields available on opening.

A map and results list can become a map with a draggable results sheet.

A large editorial landscape photograph might become a portrait crop with its title moved outside the image.

Shrinking everything and hiding the sidebar is rarely enough.

I do keep horizontal scrolling where the two-dimensional relationship is valuable. Spreadsheets, timelines and engineering drawings can genuinely need it.

## [S] Check the awkward middle widths

I think 768–1100px is where a lot of otherwise excellent work comes apart.

The desktop sidebar is still present. The headline has wrapped onto an extra line. The image is too narrow to make sense. There is technically room for three columns, but there is no longer room for three *good* columns.

I prefer to change the arrangement when its original visual relationship breaks, even if the conventional breakpoint is another 100px away.

# 11. How I look at the result

## [R] Judge the rendered screen as a picture first

This is probably the most important part of the process to reproduce.

When I can render and inspect the result, I try to stop thinking about the implementation. I look at the screen as if somebody else had made it.

I examine it at several scales.

**At thumbnail size**, I look for the distribution of large dark and light areas, the dominant object, the shape of the typography and the balance of empty and occupied space.

**At normal size**, I look at what my eye encounters first, whether the copy is comfortable, the actual crop of the images, and whether the controls feel proportionate to their jobs.

**At close range**, I look at icon weight, alignment, text rendering, borders, corners, image edges and the transitions between surfaces.

A surprising number of design problems are obvious at thumbnail size and almost invisible while you're concentrating on the individual component.

## [R] Make the first revision substantial

A generic model reviews the screenshot and changes a gap from 20px to 24px, adds a shadow and adjusts the accent colour.

My first revision is often considerably more disruptive.

| What I see | What I'm likely to try |
|---|---|
| Everything looks equally important | Enlarge the principal element substantially and remove a competing element |
| The opening feels like a template | Replace the image, change its relationship to the page edges, rewrite the headline |
| The page feels strangely cheap | Remove several decorative treatments and reconsider the typeface and photography |
| The dashboard feels like a presentation | Reduce the introductory material and increase the amount of actual working content |
| The page feels empty | Enlarge the useful content or improve the asset before adding more objects |
| The layout feels busy | Remove a level of containment and consolidate secondary actions |
| The photography feels incidental | Give it substantially more area and a more deliberate crop |
| The typography feels timid | Try a larger size, lighter weight, tighter setting and fewer words |
| The mobile version feels endless | Reorder the material and reduce repeated introductions and framing |

I particularly want you to be willing to change something by 30% after seeing it.

There are many screens where a title going from 64px to 68px changes almost nothing, while going from 64px to 96px suddenly makes the whole composition intelligible.

## [S] Look at the screen with individual decisions temporarily removed

I find these useful experiments.

- Hide all the shadows.
- Hide the secondary paragraph.
- Remove the background from the cards.
- Turn the screen greyscale.
- Cover the logo.
- Replace the best photograph with an ordinary one.
- Close the navigation.
- Populate the list with fifty items instead of five.

Each reveals something different.

If removing the card backgrounds improves the page immediately, the boundaries were probably doing very little. If the entire identity disappears with the logo, I may have missed an opportunity. If the design collapses with ordinary photography, I need to know whether the owner will actually be able to maintain that standard of imagery.

A utility that someone uses eight hours a day can be perfectly successful with very little visible branding. I wouldn't make it stranger solely to pass the logo test.

# 12. What I remove, and when I stop

## [R] Be particularly suspicious of things added to make the page look designed

These are some of the first things I'd question in my own output.

- An eyebrow label above every heading.
- A badge announcing that a product is new, innovative or powered by AI.
- Two calls to action where only one leads somewhere useful.
- An abstract gradient glow behind an already interesting object.
- Decorative floating interface fragments around a product screenshot.
- Three feature cards merely because the grid has three columns.
- A repeated heading, explanatory paragraph and button at the beginning of every section.
- A large dashboard greeting.
- An illustration occupying the space where a useful example could go.
- A scroll animation that makes visitors wait for ordinary content.
- A persistent visual texture that competes with reading.

I have used almost all of these devices in contexts where they were appropriate.

My objection is to their automatic inclusion. A brutalist poster, an extravagant fashion campaign and a children's drawing application may all get a great deal of decoration from me. I want to know why *that particular decoration* belongs there.

I also refuse to use fabricated customer logos, invented endorsements, impressive-looking unsupported metrics or meaningless charts to give a product borrowed credibility.

## [S] Know when further polish is becoming damage

I consider a design close to finished when:

- The opening makes a specific, memorable impression appropriate to the brief.
- The important repeated element still looks good with realistic content.
- The working states feel as considered as the initial screen.
- The mobile arrangement has its own convincing proportions.
- Removing another significant element would cost something useful.
- My proposed improvements have become increasingly difficult to justify in terms of what someone will see, understand or do.

At that point, adding another beautiful detail can easily make the result worse.

# The five things I'd change in your process first

If you changed only five things, these are the ones I'd bet on.

1. **[R] Describe the finished screenshot before naming the components.** Include the approximate size of the largest thing, what touches the edges, where the title breaks, and what occupies the quiet area. Be specific enough that another person could sketch it.

2. **[R] Find one design idea that could only have come from this subject.** A catalogue of hanging pendants, a programme built around showtimes, a waveform that is also the control. Let that idea affect the actual arrangement of the interface.

3. **[R] Push the differences in scale, density and space much further.** Make the important photograph bigger, the navigation quieter, the working table denser, the gap between unrelated sections more generous. Give yourself permission to make an uneven composition.

4. **[R] Treat imagery as a primary design decision.** Commission or generate it for the geometry of the screen, choose a precise visual technique, and let the result influence the surrounding layout. One exceptional image can replace an enormous amount of interface decoration.

5. **[R] Render, look, and be prepared to redesign.** Judge the whole screen at a distance before inspecting the components. Make at least one serious attempt to improve the composition after seeing it. Be willing to discard something you implemented perfectly if the finished picture would be better without it.
