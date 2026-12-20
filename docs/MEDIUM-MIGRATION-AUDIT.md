# Medium export migration audit

**Export scope:** the `posts/` directory from the user's Medium export only. Other export folders are intentionally excluded.

## Inventory

- 405 HTML files recovered from `posts/`.
- 393 files are published entries; 12 are drafts (identified by the export's `draft_` filename prefix).
- 203 published long-form entries (at least 1,000 visible body characters) match the current technical/leadership topic filters and are migration candidates, not yet approved for publication.
- 47 additional published long-form entries did not match the initial topic filters and remain subject to manual relevance review.
- 143 shorter published entries are mostly replies, acknowledgements or short comments; they are not treated as full articles by default.
- Drafts are excluded from public migration unless separately approved.

## Preservation rules

1. Do not rewrite, translate, summarize, correct or modernize article text.
2. Preserve title, publication date, source URL, language, headings, paragraphs, lists, quotations, links, code and image references.
3. Keep Medium as the source of truth until each migrated page passes content comparison.
4. Detect cross-posts against the personal blog by title and body fingerprint. A title match alone is not proof of identical content.
5. Do not publish drafts or private notes.
6. Do not import any export folder other than `posts/`.

## Export-specific rendering cases

- 200 of the 203 current candidates contain images.
- 99 contain code blocks.
- 112 contain blockquotes.
- 144 contain unordered lists and 25 contain ordered lists.
- 10 contain GitHub Gist embed scripts. These must not be executed as third-party scripts in the portfolio; preserve the Gist destination as a safe link/reference instead.
- 2 contain iframes and need a rendering/security review.
- Image URLs in the export commonly point to Medium's CDN. Preserve their original references initially; localize only when the image can be retrieved and its rights/attribution remain clear.

## Current status

The Astro article collection, archive pages and individual article route exist on the `migration/articles` branch in draft PR #1. The branch passes `astro check` and `astro build`. No Medium article body has been committed yet. No DNS or Netlify settings have been changed.

The candidate inventory is maintained separately as a generated CSV and is not a substitute for the original export.
