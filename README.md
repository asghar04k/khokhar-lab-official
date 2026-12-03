# The Lab of NODD website

The new website for the Khokhar Lab (Neurobiology of Dual Disorders), Western University.

All the words, people, papers and photos live in a handful of plain files in **`src/data/`**.
You don't need to touch any design code to keep the site up to date.

---

## Where everything lives

| To change… | Edit this file |
|---|---|
| Lab name, email, address, X/social links, logo | `src/data/site.ts` |
| Team members and bios, alumni ("Wall of Fame") | `src/data/team.ts` |
| Dr. Khokhar's bio and drop-downs (education, awards, service…) | `src/data/pi.ts` |
| Research themes, methods, open-source tools | `src/data/research.ts` |
| Publications (and which ones are featured) | `src/data/publications.json` |
| News posts | `src/data/news.ts` |
| Gallery photos, and which X posts appear on the site | `src/data/gallery.ts` |
| Colours | top of `src/styles/global.css` |

Photos go in `public/images/` (`team/`, `gallery/`, `research/`, `brand/`).
Paper PDFs go in `public/pdfs/`.

---

## The easiest way: ask Claude (or any AI coding assistant)

Open this folder in Claude Code (setup steps in `HANDOVER.md`) and just say what you want, for example:

- "Add Jane Doe as a new MSc student. Her photo is jane.jpg on my Desktop and here's her bio: …"
- "Move Hannah Nicholson to alumni. She's now a PhD student at McGill."
- "Add a news post: Kendra won best poster at CAN 2027, June 2027."
- "Add this new paper to publications and feature it: [paste the citation]."
- "Add these three lab outing photos to the gallery under Lab life."

Then ask it to "check it builds and push it". The live site updates by itself a minute later.

## Doing it by hand

1. Open the file from the table above (on GitHub you can click the pencil icon to edit in the browser).
2. Copy an existing entry, paste it, and change the text between the quotes.
3. Save / commit. Vercel rebuilds the live site automatically.

### Common edits

**Add a team member** (`src/data/team.ts`): copy a `{ … }` block into the right group.
Leave `photo: ""` to show coloured initials until a photo arrives.

**Add a publication** (`src/data/publications.json`): add an entry at the top:

```json
{
  "year": 2027,
  "title": "Paper title",
  "authors": "Last, F. M.*, Khokhar, J. Y.",
  "venue": "Journal Name. 2027;12(3):45-67.",
  "doi": "10.xxxx/xxxxx",
  "pdf": "/pdfs/paper-file.pdf",
  "type": "article",
  "status": "published"
}
```

- `*` after a name marks a lab trainee.
- `doi` powers the "View online" button; if it's `null` the button searches PubMed for the title.
- `pdf` shows a "PDF" button. Put the file in `public/pdfs/`. Leave `null` if there's no PDF.
- To feature a paper at the top of the page, add `"featured": true, "blurb": "One-sentence summary."`.
  Optionally add `"image": "/images/research/figure.jpg"` for a thumbnail.
- `status` can be `published`, `accepted` (shows "In press") or `submitted` (shows under "Under review").

**Post news** (`src/data/news.ts`): copy a block to the top. `date` is `"YYYY-MM"`.

**Show posts from X** (`src/data/gallery.ts`): paste post links into `featuredPosts`.

**New logo**: put the file in `public/images/brand/` and change `logo` in `src/data/site.ts`.

---

## Running it on your own computer (optional)

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # check everything builds before pushing
```

## Hosting

Live at **https://www.khokharlab.com**. The code is on GitHub (`jibrankhokhar-rgb/khokhar-lab-official`)
and hosted on Dr. Khokhar's Vercel account (project `khokhar-lab-official`): every push to `main` goes live by itself
about a minute later, and other branches get a preview link. The domain is registered at GoDaddy,
with its DNS pointed at Vercel.

## Handing it over

See **`HANDOVER.md`** for a plain-English guide to keeping the site up to date with Claude,
and **`CLAUDE.md`** for the rules Claude follows when it edits this site.
