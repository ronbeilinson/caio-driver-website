# CMS setup (Sanity)

Content lives in Sanity. Editors visit `/studio` on the live site, log in, change text/images, hit **Publish** — the live site updates automatically.

If Sanity isn't configured yet, the site falls back to `src/data/content.ts` — nothing breaks. You can ship with the fallback and wire up Sanity later.

## One-time setup

### 1. Create a Sanity project

- Sign up (free) at [sanity.io/manage](https://www.sanity.io/manage).
- Click **Create new project**. Pick a name. Use the `production` dataset (default) and make it public.
- Copy the **Project ID** from the project dashboard.

### 2. Add env vars locally

Copy the example file and fill in the Project ID:

```bash
cp .env.local.example .env.local
```

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` to your project ID. Leave `SANITY_WRITE_TOKEN` and `SANITY_REVALIDATE_SECRET` blank for now.

### 3. Deploy the Studio CORS origin

From the Sanity dashboard → **API** → **CORS origins**, add:

- `http://localhost:3000` (for dev)
- Your production URL, e.g. `https://caiodriver.com`

Both without trailing slashes, with **Allow credentials** checked.

### 4. Seed the initial content

Generate a write token: Sanity dashboard → **API** → **Tokens** → **Add API token**, role **Editor**. Paste it into `SANITY_WRITE_TOKEN` in `.env.local`.

Then run:

```bash
npx tsx scripts/seed-sanity.ts
```

This copies everything from `src/data/content.ts` into Sanity as the starting content.

### 5. Upload images

Run `npm run dev`, go to `http://localhost:3000/studio`, log in with your Sanity account. For each page document, upload the matching image (the fallback image path is in `src/data/content.ts`). The current files live in `public/images/`.

### 6. Deploy env vars to Vercel

In Vercel → **Settings** → **Environment Variables**, add:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET` (`production`)
- `NEXT_PUBLIC_SANITY_API_VERSION` (`2024-10-01`)
- `SANITY_REVALIDATE_SECRET` — any long random string

Redeploy.

### 7. Wire the webhook (instant updates on publish)

In Sanity dashboard → **API** → **Webhooks** → **Create webhook**:

- **URL**: `https://your-site.com/api/revalidate`
- **Dataset**: `production`
- **Trigger on**: Create, Update, Delete
- **HTTP method**: POST
- **API version**: `v2024-10-01`
- **Secret**: paste the same value you set in `SANITY_REVALIDATE_SECRET`

Now whenever anyone hits **Publish** in the studio, the live site invalidates its cache and serves the new content within seconds.

## Day-to-day editing

The editor goes to `https://your-site.com/studio`, logs in with the Sanity account, picks a page, edits, clicks **Publish**. Done. No code, no git, no deploys.

To invite your friend as an editor: Sanity dashboard → **Members** → **Invite**, role **Editor**.
