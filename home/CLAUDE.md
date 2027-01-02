# Homepage: the museum

The page at rickrobbins.com. Plain HTML, CSS and JS plus Three.js r128 from cdnjs. No build step: edit `/index.html` directly and push. Live as the homepage since 2027-01-01 (previewed at /v5 before that). Paths like `media/` below mean `home/media/`.

- `/index.html` (in the repo root): the whole page. The wall is the `WORK` list, the client words are the `WORDS` list.
- `media/<id>-1.jpg` is a project's tile (16:10). `media/<id>-full.jpg` is its full-length screenshot, loaded only when opened.
- A fifth value in a `WORK` row is an old site's image id. That tile washes from old to new when a visitor arrives. Switched off for now: the Shems before/after is saved in commit af0e862 for a future section.
- A sixth value is a video id. That tile plays its header on the wall. In the viewer the header plays on top and the page screenshot continues below it (`HEAD` holds where each one joins). `portal` opens the film instead.
- The camera keeps one steady distance. Nothing zooms until a piece is opened.
- Two featured rooms share one layout (`.feat`): `#filthy` (the cult brand) then `#portal` (the systems). Filthy Friday's videos are in `media/ff/`: replace `main.mp4` and `main.jpg` to swap its main film. Colours per room are the `--ac`, `--glow` and `--hi` values.
- `#portal` is the featured Custom Business Platform section. Don't name the client in that section or the rest of the page copy. The one exception is its title card on the wall, which says Sacred Sons (Rick, 2027-01-01). Its main film is `media/film.mp4` (poster `media/film.jpg`). The card on the wall plays the whole film from `media/platform.mp4`, a lighter copy cropped to the card's shape. To swap in a new cut, replace both: `ffmpeg -i film.mp4 -vf "crop=1728:1080,scale=1024:640,fps=24" -an -crf 27 -pix_fmt yuv420p -movflags +faststart platform.mp4`, and `media/portal-1.jpg` (1200x750 still). The side screens' large versions load from `/case-studies/sacred-sons/media/`, so don't move those files.
- The wall is a closed ring. Scrolling walks one lap, then the page continues. Drag, swipe, sideways wheel, arrow keys and the arrow buttons turn it either way without end.
- Rick's portrait is not a `WORK` row. It hangs between the last and first pieces at the entrance only, fades on scroll, and the wall closes behind it. So the last row (`bridal`) and first row (`vince-co`) flank him in the hero. Rick chose this order: don't lead with Filthy Friday or Sacred Sons. The gap between headline and portrait is set in `place()` (`rise`).
- The words wall keeps one zoomed-out distance and turns slowly by itself (it pauses on hover, drag and while a card is open). Clicking a person opens their photo and full quote. Phones show name and role on the wall, quote on tap.
- The words wall shows each speaker's portrait with the quote as a museum label. `FOC` holds each face position and crop.
- Every booking button carries `data-book` and opens the same GoHighLevel calendar as `/book` in a popup. Without script it just links to `/book`.
- The link preview image is `media/share.jpg` (1200x630). Title and description are at the top of `index.html`.

- `filthy` and `viktor` open as case studies, not pages: the text, numbers and shots are in `CASE`, the shots in `media/case/`. Add an id to `CASE` to give any piece this treatment. The Viktor work is concept work, so keep it labelled that way.

## About me
The About window (`#rd`) shows the bio plus Rick's work history from the `JOBS` list, taken from /viktor-and-rick. Sacred Sons ends in 2026 there because he has left. Update `JOBS` when a role changes.

## Phones (2027-01-01)
The 3D museum is for larger screens only. Rick found it glitchy and awkward on his phone, so phones (`window.PHONE`: 700px wide or less, or a phone on its side) never load Three.js. `phone()` in `/index.html` builds their version from the same `WORK` and `WORDS` lists, so a new piece shows up in both.
- Order: tagline, his photo with "About me", then the portfolio as a swatch deck (`.deck`, Rick's idea). Every card has a hole punched at the bottom left (`--hx`, `--hy`) and turns on one shared binder ring; the ring is two SVG halves, one behind the cards and one in front. The button sits bottom right.
- The deck is an ordinary one-screen section. Never tie it to the page scroll: Rick found scrolling through every card cumbersome. Swipe, tap a peeking card, or use the arrows. It loops.
- Tried and dropped on 2027-01-01: a plain vertical list ("hallway"), a sticky card stack, and the deck pinned to the scroll.
- One video plays at a time. Testimonials are a sideways swipe.
- Positions come straight from the scroll, and the address bar changing the window height is ignored, so scrolling up is the exact reverse of down. Keep it that way.
- Tablets still get the museum, with one wall video at a time (`PH`). If the browser drops the WebGL context the wall redraws, or becomes a plain grid after 5 seconds.

## Hidden for now (Rick, 2027-01-01)
- The Filthy Friday room (`#filthy`) and the "Your voice is the interface" section (`#voice`) are commented out in `/index.html`, marked `HIDDEN`. Filthy Friday is still a card on the wall. A new film is coming for its room.
- The Viktor card is a commented row in `WORK`. Its case study text stays in `CASE`.

## Adding a piece of work
1. Pick a short id, like `new-client`.
2. Put `new-client-1.jpg` (tile, 1200x750) and `new-client-full.jpg` (full-length screenshot, 1200 wide) in `media/`.
3. Add a row to `WORK` in `index.html`, where it should hang: `['new-client','Client Name','What they do','One or two sentences.'],`
4. For a playing header, add `new-client.mp4` (880x550, muted, a 6 to 10 second loop) to `media/` and end the row with `,'','new-client'],`. Add a `HEAD` entry so the video joins the page below it in the viewer.

Files are found by name, so there is no list to update. The room, the scroll length and image loading adjust by themselves. Tested with 24 pieces.
