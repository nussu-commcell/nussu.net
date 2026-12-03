# nussu.net

The live site is the Next.js 16 app in `nextjs/` (Vercel project `nussu-net`, Kelin Studio team,
Root Directory `nextjs`). Read `nextjs/README.md` first. Pushes to `main` deploy production.

- CSS Modules, Framer tokens (`--token-*`) and text presets (`.p-<id>`); breakpoints 1440/1280/810.
- Content lives in `nextjs/src/content/` (projects, weekly posts) and in each page's components.
- `nextjs/vercel.json` must keep `"framework": "nextjs"`.
- The root files are the retired Framer export (rollback only). Do not edit them for site changes.
- DNS: Cloudflare (Kelin Studio account). Keep MX/TXT records untouched.
- Rollback: promote the last good deployment in Vercel. For the Framer export, point nussu.net's
  DNS back to Netlify (`nussu-website-framer.netlify.app`), which still serves the root files.
- The repo is public: no secrets.
