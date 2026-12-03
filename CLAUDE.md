# Notes for Claude (or any AI assistant) working on this site

This is the official Khokhar Lab website (Western University), live at
**https://www.khokharlab.com**. It is a static Astro site. It is looked after by two people:

- **Dr. Jibran Khokhar** (lab PI, site owner): GitHub `jibrankhokhar-rgb`. He owns the code and the hosting.
- **Asghar Khan** (built the site; has moved on from the lab but still helps when asked): GitHub
  `asghar04k`, a collaborator on the repository.

Dr. Khokhar doesn't want to learn the code. Do the work for them, then explain what changed in
plain words (no jargon, no file dumps). Asghar or others in the lab may also be working on the site, so always start
from the latest version (see "Every session" below).

## Every session

1. `git pull` first, so you have the other person's latest changes.
2. If `node_modules` is missing, run `npm install` once.
3. Make the change. Content changes are almost always in `src/data/` (table in `README.md`).
4. Run `npm run build` and fix any errors. Never report a change as done if the build fails.
5. Offer a look: `npm run dev`, then http://localhost:4321.
6. **Publishing**: when the person says to publish (or "push it", "make it live"), commit and
   `git push origin main`. Vercel rebuilds the live site by itself in about a minute.
   - Small content edits (people, papers, news, photos, wording) can go straight to `main`.
   - Bigger changes (layout, design, new pages) go to a branch first, e.g.
     `git push origin HEAD:preview`, so they get a Vercel preview link to check before merging.
   - Don't commit or push unless they ask. Never force-push, rebase or amend commits that are
     already pushed.
7. After pushing to `main`, check that https://www.khokharlab.com updated (give it a minute or two).

## Rules the lab has set

- **Name**: the lab is "Khokhar Lab" only. Don't use its former name or acronym anywhere on the site.
- **Never delete a person.** When someone leaves, move them to `alumni` in `src/data/team.ts`
  with where they went next, if known.
- **Groups in `team.ts`**: Research staff (currently only Dr. Hakan Kayir), Postdoctoral fellows,
  PhD students, Master's students, Undergraduate students. Ask if unsure where someone belongs.
- **Bios written by someone other than the person** get `draft: true` until that person approves.
- **Photos**: a headshot someone uploaded through the lab Google Form always beats a LinkedIn
  photo. Team photos are square, head centred, about half the frame tall, a little space above
  the hair. Lowercase-hyphenated file names (`jane-doe.jpg`). Resize to at most 1600px and strip
  location data before adding (`sips -Z 1600 file.jpg` on a Mac).
- **No lab animals** in any photo or video on the site: no lab animals, cage cards, cage racks or room
  numbers. Other animals (such as the horses at a lab outing) are fine. Check every frame of a video before adding it, and trim it if needed.
- **Privacy**: no personal emails or phone numbers, no photos of anyone who hasn't agreed to be
  on the site, no unpublished data.
- **Publications**: newest first in `src/data/publications.json`. `*` after a name marks a lab
  trainee. Add a DOI when you can find one. Only add PDFs that are open access or author versions.

## Homepage video

- The clips are listed in `heroVideos` in `src/data/site.ts`. They play in order and cross-fade
  (two stacked `<video>` layers in `src/pages/index.astro`, so there's no black flash between clips).
- Dr. Khokhar's preferences: **no sound at all** (strip the audio track), and only short,
  **steady** shots. Cut out pans, zooms and shaky hand-held moments, even if a clip ends up only
  2-3 seconds long.
- Clips live in `public/videos/` (H.264 `.mp4`, 720p, about 1-3 MB each, no audio). Each has a
  poster image of its first frame in `public/images/gallery/<same-name>.jpg`.
- Gallery videos (`src/data/gallery.ts`) reuse the same files.

## Hosting (for reference)

- Code: GitHub `jibrankhokhar-rgb/khokhar-lab-official` (owned by Dr. Khokhar; it used to be
  `asghar04k/khokhar-lab-official`, and that old address still redirects).
- Hosting: Dr. Khokhar's own free Vercel account, project `khokhar-lab-official`. Every push to `main` deploys to production;
  other branches get preview links.
- Domain: `khokharlab.com` is registered at GoDaddy. Its DNS points at Vercel
  (A `@` → 216.198.79.1, CNAME `www` → the value shown in Vercel → Project → Domains).
  `khokharlab.com` redirects to `www.khokharlab.com`.
