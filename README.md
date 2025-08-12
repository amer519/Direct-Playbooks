# Direct Playbooks – Netlify Forms Build (Next.js + Tailwind)

Fully working:
- Next.js 14 + Tailwind
- Netlify Forms newsletter capture (no external ESP)
- All pages wired + valid PDF in /public

## Run locally
npm install
npm run dev

## Deploy to Netlify
- Build command: npm run build
- Publish directory: .next
- After first deploy, submit the newsletter form once on production so Netlify registers it (a hidden pre-rendered form is also included).

## Pages
- / (home)
- /guides (index), /guides/[slug]
- /posts/dm-playbook
- /templates
- /tools
- /newsletter
- /about, /privacy, /terms

## Forms
Form name: newsletter
Markup uses data-netlify="true" + hidden form-name and honeypot.
Submissions appear in Netlify → Forms.
# Direct-Playbooks
