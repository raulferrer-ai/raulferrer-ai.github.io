# Medium export migration audit

**Export scope:** the `posts/` directory from the user's Medium export only. Other export folders are intentionally excluded.

## Recovery and inventory

The original ZIP had a truncated central directory. Its local entries were recovered by parsing each raw DEFLATE stream and rebuilding the archive. The rebuilt archive passed `zipfile.testzip()`; all 557 entries were non-empty and readable.

- 405 HTML files recovered from `posts/`.
- 393 published entries and 12 drafts.
- 254 published long-form entries (at least 1,000 visible body characters).
- 203 long-form entries match the current technical/leadership topic filters and are migration candidates, not yet approved for publication.
- 51 additional long-form entries did not match those filters and remain subject to relevance review.
- 8 short-form published posts and 131 short responses/entries.
- 19 Medium entries have title similarity with one of the 31 personal-blog articles. These are **possible cross-posts only**; no item is to be discarded on title similarity alone. Body comparison is still required.

## Preservation rules

1. Do not rewrite, translate, summarize, correct or modernize article text.
2. Preserve title, publication date, canonical source URL, language, headings, paragraphs, lists, quotations, links, code and image references.
3. Keep the original export as the source of truth until each migrated page passes content comparison.
4. Deduplicate cross-posts only after comparing their bodies. A title match alone is not proof of identical content.
5. Do not publish drafts or private notes.
6. Do not import any export folder other than `posts/`.

## Export-specific rendering cases

Among the 203 current candidates:
- 200 contain images (476 image elements in total).
- 103 contain code elements.
- 112 contain blockquotes.
- 144 contain unordered lists and 25 contain ordered lists.
- 10 articles contain 112 GitHub Gist embed scripts. Do not execute third-party Gist scripts; convert each embed to a direct Gist link, retaining the original Gist identifier.
- 2 articles contain 3 YouTube iframes. Preserve the embed target and review responsive sizing/accessibility before publication.

Across all 405 posts there are 3 YouTube iframe elements in 2 posts. Image URLs in the export point to Medium's CDN. Preserve their original references initially; localize only when an image can be retrieved and its attribution/rights remain clear.

## Current status

The Astro article collection, archive pages and individual article route exist on the `migration/articles` branch in draft PR #1. The latest audit-doc update still needs a fresh CI run. No Medium article body has been committed yet. No DNS or Netlify settings have been changed.

Generated audit CSVs are kept outside the repository. They are inventory aids, not substitutes for the original export.
