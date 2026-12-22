# Personal blog → portfolio import package

## Scope
- 31 published posts (`draft: false`) from the supplied Astro/Twilight source.
- 11 drafts excluded.
- Markdown article bodies are preserved; only relative local image targets are rewritten to their new public asset paths.
- Original source paths, original URLs, publication dates, categories, tags, subtitles, descriptions and cover metadata are retained in frontmatter/manifest.
- Local assets are copied without recompression to `public/images/articles/<slug>/`.
- No Medium content is included in this package.

## Destination
- Markdown: `src/content/articles/<slug>.md`
- Assets: `public/images/articles/<slug>/...`

## Required schema extension
The current portfolio collection schema should add optional fields `subtitle`, `description`, `cover`, `coverInContent`, `pinned`, and `sourcePath`. The current article page should use `description` for its page description. The generated slugs are flat and therefore compatible with the existing `src/pages/writing/[slug].astro` route.

## Validation
- `manifest.csv` contains one row per imported post and the SHA-256 of the original Markdown body.
- `source_assets` counts all sibling non-Markdown assets copied for each post.
- This package is staging material only; it has not been committed or deployed.
