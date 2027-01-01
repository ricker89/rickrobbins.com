# v5: museum homepage concept

Single page at rickrobbins.com/v5/. Plain HTML, CSS and JS plus Three.js r128 from cdnjs. No build step.

- `index.html`: the whole page. The wall is the `WORK` list, the client words are the `WORDS` list.
- `media/<id>-1.jpg` is a project's tile (16:10). `media/<id>-full.jpg` is its full-length screenshot, loaded only when opened.
- A fifth value in a `WORK` row is the old site's id. That tile redesigns itself when a visitor arrives.
- A sixth value is a video id. That tile plays on the wall and opens the film plus the four side screens.
- The wall is full at 12 entries. Swap one out, or raise `R`, before adding another.
- `#portal` is the featured Sacred Sons section. Its film and main-screen videos load from `/case-studies/sacred-sons/media/` and `/viktor-and-rick/rick/sacred-sons/`, so don't move those files.
- `noindex` is on while this is a preview. Remove that line if this becomes the homepage.
