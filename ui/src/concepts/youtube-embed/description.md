# YouTube Embed

A responsive YouTube video embed framed by a token-driven surface.

- Fixed 16:9 ratio
  - `aspect-video` keeps the frame correct at any width; the iframe fills it 100%.
- Height-capped
  - `max-h-[60vh]` stops a full-width embed from taking over the viewport.
- Takes a `videoId`, not a URL
  - Builds the `youtube.com/embed/<id>` src itself; avoids pasting share-URL cruft.
- Accessible
  - `title` labels the iframe (falls back to a sensible default).
- Token-driven: frame surface, radius and padding pull from tokens, so it reskins with the theme.

## Why it feels good

The video sits in a subtle framed well instead of floating raw on the page, and the aspect-ratio + height cap keep layouts stable no matter the container width.

## Changelog

- 0.1.0 — Initial embed: `videoId` + `title`, 16:9 aspect, `max-h-[60vh]`, token-framed.
