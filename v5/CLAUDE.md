# v5: museum homepage concept

Single page at rickrobbins.com/v5/. Plain HTML, CSS and JS plus Three.js r128 from cdnjs. No build step.

- `index.html`: the whole page. The wall is the `WORK` list, the client words are the `WORDS` list.
- `media/<id>-1.jpg` is a project's tile (16:10). `media/<id>-full.jpg` is its full-length screenshot, loaded only when opened.
- A fifth value in a `WORK` row is an old site's image id. That tile washes from old to new when a visitor arrives. Switched off for now: the Shems before/after is saved in commit af0e862 for a future section.
- A sixth value is a video id. That tile plays its header on the wall. In the viewer the header plays on top and the page screenshot continues below it (`HEAD` holds where each one joins). `portal` opens the film instead.
- The camera keeps one steady distance. Nothing zooms until a piece is opened.
- The room grows to fit the number of entries (12 now). Past about 14 the walk gets long.
- `#portal` is the featured Custom Business Platform section. Don't name the client anywhere in the page copy (Rick, 2027-01-01). Its main film is `media/film.mp4` (poster `media/film.jpg`): to swap in a new cut, replace those two files. The side screens' large versions load from `/case-studies/sacred-sons/media/`, so don't move those files.
- The wall is a closed ring. Scrolling walks one lap, then the page continues. Drag, swipe, sideways wheel, arrow keys and the arrow buttons turn it either way without end.
- The first `WORK` row (`me`) is Rick's photo. It sits front and centre in the hero and opens his bio.
- The words wall shows each speaker's portrait with the quote as a museum label. `FOC` holds each face position and crop.
- `noindex` is on while this is a preview. Remove that line if this becomes the homepage.
