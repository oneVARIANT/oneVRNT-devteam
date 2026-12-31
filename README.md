# oneVRNT Dev

Standalone website for **oneVRNT Dev** — an independent collective of four friends (**Kyle A. Acuña**, **Darl Shanen Floresca**, **Hezekiah Christal Dionisio**, and **John Gabriel L. Gabon**) who build software, tools, and experiments together, operating **under oneVRNT** (the Philippines-based YouTube content creator and gaming collective, est. 2023).

> **Positioning Note:** oneVRNT Dev is **not** a developer team servicing oneVRNT's YouTube channel. It is an independent four-friend builder collective operating under the main oneVRNT organization.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode) + Vite 8
- **Typography:** Self-hosted `@fontsource/space-grotesk`, `@fontsource/inter`, and `@fontsource/jetbrains-mono` (zero external font CDN dependencies)
- **Linting & Verification:** ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `typescript-eslint`), Node data-contract checks, and Playwright headless browser verification
- **Hosting Model:** 100% static build (`dist/`) using relative `./` asset paths (`base: './'`) for zero platform or domain lock-in

---

## Local Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Start local dev server
pnpm run dev

# Typecheck TypeScript (app + vite config)
pnpm run typecheck

# Run ESLint across src/, vite.config.ts, and tests/
pnpm run lint

# Build production static output into dist/
pnpm run build

# Preview built static bundle locally
pnpm run preview

# Run static/data contract checks
pnpm run test:unit

# Run Playwright headless verification (desktop 1440x900 & mobile 375x812)
pnpm run verify
```

---

## How to Update Site Content & Data

All editable content lives cleanly in `src/config/` and `src/data/` so you never have to dig through UI components to update copy:

### 1. Update Team Member Details (`src/data/team.ts`)
Each of the four friends (`'zeke'`, `'founder'`, `'darl'`, `'gab'`) has an entry in `TEAM_MEMBERS`:
1. Open `src/data/team.ts`.
2. Update `displayName`, `fullName`, `handle`, `role`, `focusAreas`, and `bio`.
3. Add real URLs inside `links` (`github`, `portfolio`, `x`) only when live—leave unused keys omitted so no dead links render.

### 2. Update Accomplishments & Projects (`src/data/accomplishments.ts`)
1. Open `src/data/accomplishments.ts`.
2. Edit existing entries or add new items to `ACCOMPLISHMENTS`.
3. Set `category` to `'Organization Milestones'`, `'Researches'`, or `'Hackathons'`.
4. Attribute contributors using member IDs (`'founder' | 'darl' | 'zeke' | 'gab'`).
5. Optional: add `url` when a live repo or public demo URL exists.

### 3. Update Site Metadata & Contact Email (`src/config/site.ts`)
1. Open `src/config/site.ts`.
2. Update `contactEmail` (`info@giyugg.org`), `tagline`, or other site-level metadata as needed.

### 4. Update Parent-Child Ecosystem Copy (`src/data/ecosystem.ts`)
Edit `BOUNDARY_STATEMENT`, `ECOSYSTEM_ENTITIES`, or `PARENT_CHILD_PRINCIPLES` if organizational descriptions evolve.

---

## Deploying & Relocating Domains (`onevrnt-dev.giyugg.org` → `developers.onevrnt.ph`)

This project is built with **zero hardcoded single-domain assumptions**:
- `vite.config.ts` sets `base: './'` so all JS, CSS, and SVG assets resolve relative to whatever host or path serves `dist/`.
- `index.html` uses `./favicon.svg` and includes no hardcoded `canonical` or `og:url` domain tags.
- `src/config/site.ts` reads optional environment variables (`VITE_SITE_URL`, `VITE_DOMAIN_LABEL`) and otherwise resolves the active host dynamically from `window.location.host`.

### Initial Deployment (`onevrnt-dev.giyugg.org`)
1. Run `pnpm run build` to generate `dist/`.
2. Deploy `dist/` to your static host of choice (Cloudflare Pages, GitHub Pages, Netlify, Nginx, S3, etc.).
3. Point the `onevrnt-dev.giyugg.org` DNS record (`CNAME` or `A/AAAA`) to your static host and enable TLS.
4. *(Optional)* Copy `.env.example` to `.env` if you want `VITE_SITE_URL` / `VITE_DOMAIN_LABEL` baked in at build time.

### Later Relocation (`developers.onevrnt.ph`)
1. Add `developers.onevrnt.ph` as a custom domain on your static host (or upload the existing `dist/` bundle to the new host).
2. Point the `developers` DNS `CNAME` record on `onevrnt.ph` to the static host and issue TLS.
3. *(Optional)* If you set `.env`, update `VITE_SITE_URL=https://developers.onevrnt.ph` and `VITE_DOMAIN_LABEL=developers.onevrnt.ph`, then re-run `pnpm run build`. Otherwise, no rebuild is even required.
