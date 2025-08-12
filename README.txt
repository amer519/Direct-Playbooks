# Content patch: SEO-optimized guides & posts

Included:
- Updated `pages/guides/[slug].jsx` with SEO meta, JSON-LD, and 3 new guides.
- Updated `pages/guides/index.jsx` to link new guides.
- Updated `pages/posts/dm-playbook.jsx` with SEO meta + JSON-LD.
- New posts (3):
  - `pages/posts/pricing-math-for-makers.jsx`
  - `pages/posts/7-day-dm-launch-plan.jsx`
  - `pages/posts/post-purchase-follow-up-sequence.jsx`

## Guides vs Posts

- **Guides** live at `/guides/<slug>` and are authored inside the single dynamic file `pages/guides/[slug].jsx` via the `CONTENT` object. They’re short, step-by-step checklists with a consistent layout.
- **Posts** live at `/posts/<slug>` and each is its own page file. Use these for longer articles with custom formatting, tables, images, etc.

## How to add one

- **New guide:** add an entry to `CONTENT` in `pages/guides/[slug].jsx` (include `seoTitle` and `seoDescription`), then add a Card in `pages/guides/index.jsx` (and optionally on the home page).
- **New post:** create a new file in `pages/posts/your-slug.jsx` (copy one of the new posts as a template) and add a Card where you want it linked.

After adding content:
```bash
git add .
git commit -m "Content: add guide/post"
git push
```
Netlify will rebuild and deploy.
