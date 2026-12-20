# Medium export migration audit

**Export scope:** the `posts/` directory from the user's Medium export only. Other export folders are intentionally excluded.

## Recovery and inventory

The original ZIP had a truncated central directory. Its local entries were recovered by parsing each raw DEFLATE stream and rebuilding the archive. The rebuilt archive passed `zipfile.testzip()`; all 557 entries were non-empty and readable.

- 405 HTML files recovered from `posts/`.
- 393 published entries and 12 drafts.
- 254 published long-form entries (at least 1,000 visible body characters).
- 203 initial long-form candidates matched technical/leadership topic filters.
- 26 of those initial candidates were excluded as low relevance (general self-help, productivity, creator/Medium marketing or unrelated trend pieces).
- 177 curated long-form articles remain in scope: 159 have no title-level match against the personal blog; 18 published articles are held for cross-post body comparison.
- 51 additional long-form entries did not match the initial technical/leadership filter and remain outside the curated set.
- 8 short-form published posts and 131 short responses/entries.
- 12 drafts are excluded from public migration.

## Preservation rules

1. Do not rewrite, translate, summarize, correct or modernize article text.
2. Preserve title, publication date, canonical source URL, language, headings, paragraphs, lists, quotations, links, code and image references.
3. Keep the original export as the source of truth until each migrated page passes content comparison.
4. Deduplicate cross-posts only after comparing their bodies. A title match alone is not proof of identical content.
5. Do not publish drafts or private notes.
6. Do not import any export folder other than `posts/`.

## Export-specific rendering cases

Among the 177 curated articles:
- 174 contain images (439 image elements in total).
- 103 contain code elements.
- 88 contain blockquotes.
- 134 contain unordered lists and 21 contain ordered lists.
- 10 articles contain 112 GitHub Gist embed scripts. Do not execute third-party Gist scripts; convert each embed to a direct Gist link, retaining the original Gist identifier.
- 2 articles contain 3 YouTube iframes. Preserve the embed targets and review responsive sizing/accessibility before publication.

Image URLs in the export point to Medium's CDN. Preserve their original references initially; localize only when an image can be retrieved and its attribution/rights remain clear.

## Current status

The Astro article collection, archive pages and individual article route exist on the `migration/articles` branch in draft PR #1. The latest audit-doc update still needs a fresh CI run. No article body has been committed to the repository yet. A separate migration package has been generated and structurally validated, but has not been applied to the repository. No DNS or Netlify settings have been changed.

Generated audit CSVs and the migration package are review artifacts, not substitutes for the original export.
