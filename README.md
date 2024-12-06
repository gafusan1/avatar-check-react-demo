# avatar-check-react-demo

![stack](https://img.shields.io/badge/stack-React%20component-blue) ![license](https://img.shields.io/badge/license-MIT-green)

A single-purpose page: check a profile picture and see where it appears. This repo is a React component for anyone curious about a profile photo, with the face search widget on the page.

> Early. It does what is described here and little else.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set `VITE_FACESEEK_REF`.
3. `npm run dev`

```bash
npm run dev
```

## The embed code

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

Replace `YOURCODE` with your own referral code. Keep the "Powered by" line; it is part of the snippet.

## How it works

`FaceSeekWidget` appends the provider's script tag to a div inside an effect and cleans up on unmount, so it plays well with route changes. The attribution line is rendered by the component, not left to you.

## Good to know

- React StrictMode mounts effects twice in development; the cleanup removes the first script so you do not get two widgets.
- The component does nothing during server rendering; use it in client-only code.

Respect people's privacy; use it to protect yourself.

A similar-looking face is not proof of identity. Notes on responsible use: [docs/NOTES.md](docs/NOTES.md).

## Roadmap

- Lazy-load when scrolled into view
- TypeScript types
- A prop to hide the caption on pages that already credit FaceSeek

## See also

For searching beyond your own collection there is the FaceSeek API (https://www.faceseek.online/resources#api). Read its terms first.

## License

MIT
