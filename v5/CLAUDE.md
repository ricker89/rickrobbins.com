# v5: museum homepage concept

Single page at rickrobbins.com/v5/. Plain HTML, CSS and JS plus Three.js r128 from cdnjs. No build step.

- `index.html`: the whole page. The wall is the `WORK` list, the client words are the `WORDS` list.
- `media/<id>-1.jpg` is a project's tile (16:10). `media/<id>-full.jpg` is its full-length screenshot, loaded only when opened.
- A fifth value in a `WORK` row is the old site's id. That tile redesigns itself when a visitor arrives.
- The wall is full at 11 entries. Swap one out, or raise `R`, before adding another.
- `noindex` is on while this is a preview. Remove that line if this becomes the homepage.
