# Notes for Claude (or any AI assistant) working on this site

This is the Khokhar Lab website (formerly "The Lab of NODD") at Western University. It is a static
Astro site. The people who ask for changes are usually lab members, not programmers:
do the work for them and explain what changed in plain words.

## Rules

- **Content lives in `src/data/`.** Almost every request (people, bios, papers, news, photos,
  research text) is an edit to one of these files. See the table in `README.md`.
  Don't change layouts or components unless someone asks for a design change.
- **Photos** go in `public/images/` (`team/`, `gallery/`, `research/`, `brand/`).
  Team photos: square, head centred, about half the frame tall, a little space above the hair.
  A headshot someone uploaded through the lab Google Form always beats a LinkedIn photo.
  Use lowercase-hyphenated file names, e.g. `jane-doe.jpg`.
- **Never delete a person.** When someone leaves, move them to `alumni` in `src/data/team.ts`
  with where they went next, if known.
- **Bios written by someone other than the person** get `draft: true` until that person approves them.
- **Publications**: newest first in `src/data/publications.json`. `*` after a name marks a lab trainee.
  Put a DOI in if you can find it. Only add PDFs that are open access or author versions.
- **Animal-care policy**: never post photos of animals, and make sure no cage cards, room numbers
  or animal IDs are visible in any photo. Use illustrations instead.
- **Privacy**: don't publish personal emails, phone numbers, or photos of anyone who hasn't agreed
  to be on the site. Don't post unpublished data.
- **Before saying you're done**, run `npm run build` and fix any errors.
  For a look, run `npm run dev` and open http://localhost:4321.
- **Publishing**: once hosting is connected, every push to `main` goes live. Only commit and push
  when the person asking says to. For bigger changes, push to a separate branch first so someone
  can check the preview.
