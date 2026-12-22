# Kilnbook

Open [index.html](index.html) directly in a browser. The app, drawings and fonts run locally without a build or server. The demo opens at Willow Studio on Wednesday, June 17, 2026. The studio has 60 members, two kilns, 12 waiting pieces, two current loads and a completed load.

[Process notebook](log.md) · [All saved frames](shots/) · [Mina’s board](shots/35-board.webp) · [Nora’s phone](shots/38-my-pieces.webp)

## Follow one piece through the studio

1. On Mina’s board, use **+** beside **Tide bowl**. The blue bowl moves into Kiln 1. Use **Undo** or the small × to return it to the shelf.
2. Click the pickup date. Change it and add a note. Choose **Mark as firing** and confirm.
3. Open Mina’s portrait menu and choose **Member view**. Nora owns Tide bowl and Fern bottle. Both now show the update. At phone width the pickup date sits beside the drawing.
4. Use the same menu to return to **Mina’s firing board**. Mark the load as cooling, then ready. Choose a pickup shelf. Return to Nora and open **Ready**. Confirm collection of just one piece.
5. To follow a different member, use **View as a member…** in the account menu. A fresh page load restores the selected sample scene.

For the mismatch, inspect the Tulip cup. The studio record for the red clay conflicts with the requested programme. You can leave it held or move it to the Cone 06 queue. It still cannot join the Cone 6 load. You can change a kiln’s programme when it is empty. To try this quickly, start at [an empty kiln](index.html?state=empty).

## Links for photographs

The query goes after `index.html`. Each link starts from a reproducible set of records. You can interact from there. The desktop shots used 1440 × 900 or 1280 × 720. The phone shots mostly used 390 × 844.

| Mina | URL suffix |
| --- | --- |
| [Waiting shelf](index.html) | No parameters |
| [Tulip cup mismatch](index.html?state=hold) | `?state=hold` |
| [Reassigned to the Cone 06 queue](index.html?state=resolved) | `?state=resolved` |
| [Tide bowl just loaded](index.html?state=added) | `?state=added` |
| [Empty load](index.html?state=empty) | `?state=empty` |
| [Full load](index.html?state=full) | `?state=full` |
| [Firing confirmation](index.html?state=confirm) | `?state=confirm` |
| [Kiln 1 firing](index.html?state=firing) | `?state=firing` |
| [Kiln 2 cooling](index.html?kiln=2) | `?kiln=2` |
| [Edit a pickup estimate](index.html?state=estimate) | `?state=estimate` |
| [Delayed pickup](index.html?state=delayed) | `?state=delayed` |
| [All pieces](index.html?view=pieces) | `?view=pieces` |
| [Firing log](index.html?view=log) | `?view=log` |

| Member | URL suffix |
| --- | --- |
| [Nora’s pieces](index.html?view=member) | `?view=member` |
| [Mae’s first visit](index.html?state=first) | `?state=first` |
| [Register a piece](index.html?view=member&state=new) | `?view=member&state=new` |
| [Ben’s hold](index.html?view=member&owner=3) | `?view=member&owner=3` |
| [Ben’s mismatch details](index.html?view=member&state=hold) | `?view=member&state=hold` |
| [Nora’s load firing](index.html?view=member&state=firing) | `?view=member&state=firing` |
| [Otis’s bowl cooling](index.html?view=member&state=cooling) | `?view=member&state=cooling` |
| [Nora’s updated date and Mina’s note](index.html?view=member&state=delayed) | `?view=member&state=delayed` |
| [Ready on shelf B](index.html?state=ready) | `?state=ready` |

The added-piece link holds the highlight and feedback for the camera. A normal add lets them fade. Use `?view=member&owner=0` through `owner=59` for the sample accounts.

## Scope of the prototype

The account menu switches views over the same in-memory records in one tab. There is no sign-in, cross-device sync, persistent storage, messaging service or connection to kiln hardware. Reloading resets the demonstration. The illustrative clay records, weekly dates and eight-piece limit are fictional. A studio would need its own verified material, glaze and firing records and a physical loading check before real use. The drawings are visual labels chosen by members.

The wordmark uses Newsreader, with DM Sans for the working text. Font licences are in [assets](assets/). The pottery is drawn in [art.js](art.js). The kiln, maker’s mark and portrait are SVG files.

## Optional checks

The app has no runtime dependencies. The review scripts need Node, Playwright Core and Chromium. Run the following from this folder with `PLAYWRIGHT_CORE` set to the installed package directory and `CHROMIUM` set to the browser executable, or use an installed Playwright Core and its default Chromium.

```sh
node qa/review.cjs check
node qa/review.cjs '41-example,390x844,view=member&state=ready'
```

The second command saves a new PNG in [shots](shots/). Use an unused number. The capture script refuses to overwrite an existing image. The last optional comma-delimited field is a sequence of button actions separated by a vertical bar. The QA scripts use a local `.preview` directory for temporary browser data.

