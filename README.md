# Henson Valley website

The public website for the Henson Valley neighborhood in Fort Washington, MD. It is written for residents
and neighbors first; the Henson Valley Architectural Control Committee (HVACC) appears as the volunteers who
run it. Under the recorded covenants the HVACC is an architectural control committee, not an incorporated
homeowners association, so the site avoids calling it an HOA.

- **Live site:** https://hensonvalley.org (domain registered at GoDaddy; DNS points to GitHub Pages)
- **Website editor (Pages CMS):** https://app.pagescms.org/github/Henson-Valley-ACC/website/main
- **Board-only documents:** a private Google Drive folder (linked from the site's *Board member access* page)

> **Everything in this repository is public.** Board-only documents (minutes, finances, homeowner
> correspondence, violation letters) go in the committee's Google Drive folder, never here.

## For committee members: editing the site

You don't need GitHub or any technical tools.

1. An existing editor invites you from Pages CMS → **Collaborators** → **Invite collaborator**.
2. Open the email invitation and sign in with the **same email address** it was sent to.
3. Pick what to edit from the left sidebar:

| Section | What it's for |
|---|---|
| **News** | Announcements and project updates. *Pin to top* keeps a post first. |
| **Events & Meetings** | Community meetings and events. Past events drop off "Upcoming" automatically. |
| **Newsletters** | Upload each seasonal newsletter as a **PDF** with a short summary. |
| **Documents & Forms** | Request forms, covenants, guidelines. Pick a category and upload the file. |
| **Pages** | General pages (Neighborhood Guide, Get Involved, Annual Fee, About…). Tick *Show in top menu* to add one to the menu; *Menu position* sets its place (News is 10, Events 20, Documents & Forms 80). |
| **Home page** | The welcome heading and message. |
| **Leadership team** | Roles and names. Leave a name blank to show "Vacant — volunteer needed." |
| **Site settings** | Site name, committee name, contact email, mailing address, annual fee details, the announcement bar, and the board Drive link. |

4. Click **Save**. The live site updates about one to two minutes later.

Tips:
- Save Word documents as PDF before uploading so they look the same for everyone.
- Every save is recorded, so mistakes can be undone. Ask the site maintainer to restore an earlier version.
- Don't name a new page *News*, *Events*, *Newsletters*, *Documents* or *Board*. Those addresses are already used.

## For committee members: board-only documents (Google Drive)

One-time setup, done by the President or Secretary:

1. Use a committee-owned Google account (for example the HVACC Gmail), not a personal one, so the documents
   stay with the committee when officers change. Turn on 2-Step Verification and give at least two officers
   recovery access.
2. In Google Drive, create a folder such as **HVACC Board – Private**.
3. **Share** → add each board member's email address. Give **Editor** to people who manage documents and
   **Viewer** or **Commenter** to everyone else. Leave *General access* set to **Restricted**.
   Never choose "Anyone with the link."
4. Copy the folder's link. In the website editor, open **Site settings** and paste it into
   **Board Google Drive folder link**. The link alone gives no access; Google still checks who is signed in.

Board members without Gmail can create a Google account with their existing email address at
https://accounts.google.com/signup (choose *Use my current email address instead*).

When a term ends, remove the person from the Drive folder **and** from Pages CMS collaborators.

## For developers

Built with [Astro](https://astro.build) (which runs on Vite) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`, plus a daily rebuild for event dates.

```sh
npm install
npm run dev       # http://localhost:4321/
npm run build     # outputs dist/
```

- Content lives in `src/content/` and is described twice: `src/content.config.ts` (site build) and `.pages.yml`
  (editor forms). Change both together.
- Uploads: images in `public/uploads/`, documents in `public/files/`. Paths saved by the CMS start with `/`;
  any base path is added at build time. The deploy workflow reads the site URL and base path from GitHub Pages,
  so the custom domain (set in the repo's Settings → Pages) is the single source of truth.

### Custom domain

`hensonvalley.org` is registered at GoDaddy and set as the Pages custom domain. Its GoDaddy DNS records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (one record each) |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 (one record each) |
| CNAME | www | henson-valley-acc.github.io |
| TXT | _github-pages-challenge-henson-valley-acc | (value from the organization's Settings → Pages → Verified domains) |

Keep the domain's auto-renew and the GoDaddy account under a committee-owned login so the site survives
changes in board membership.
