# Publishing content

Articles live in `content/articles/{slug}.md` and case studies in `content/case-studies/{slug}.md`. Files are compiled into the site at build time; no external service, CMS, or database is required. The filename and `slug` must match and use lowercase letters, digits, and hyphens. Rebuild and deploy after adding or changing content, including when a future publication date arrives.

Use YAML frontmatter followed by Markdown. Required fields for each published item are `title`, `slug`, `summary`, `author`, `category`, `published_at`, `modified_at`, `seo_title`, `seo_description`, and `tags` (a list of strings). Dates should use ISO 8601, with quotes around date-only values. Set `published: false` or `status: draft` to exclude a draft; future publication dates are also excluded until the next build on or after that date. Categories are generated from published article metadata. Existing `business`, `engineering`, and `market` category keys retain their established display names; other category names can be supplied directly. Category URLs use a lowercase hyphenated version of the category value.

Optional fields include `featured: true` (prioritizes a case study on the homepage), `references` (a list of objects with `title` and an HTTP(S) `url`), and `related`. Use related lists named `articles`, `case-studies`, and `projects`, each containing existing slugs. Relationships can also be inferred from exact shared tags or categories; nonexistent targets are ignored. Existing project JSON files can use the same `related` and `tags` fields.

Case study Markdown can describe the business challenge, solution, technical implementation, and verified outcomes using ordinary headings and links. Include only verified claims and sources. No example content is published automatically.

For local development on Windows, Webpack rejects repository paths containing `!`. Open the repository through a drive-letter alias such as `subst P: "E:\Personal Project!\personal-portfolio"`, then run `npm run dev` from `P:\`. Remove the alias with `subst P: /D` after stopping the server. Vercel builds use its own checkout path.
