# Keeping the lab website up to date

A short guide for whoever looks after the site once the MMS capstone group (Dopaminions)
hands it over. You don't need to know how to code.

## What you're getting

- **The code**: a GitHub repository (currently `asghar04k/khokhar-lab-site`; it will be moved to
  or shared with the account the lab picks).
- **The hosting**: Vercel (free). Once it's connected, the live site rebuilds by itself a minute
  after every change on GitHub.
- **The words, people, papers and photos** sit in a few plain files in `src/data/`
  (see the table in `README.md`).

## Option 1: ask Claude to do it (recommended)

**One-time setup** (about 15 minutes; ask the capstone group for help the first time):

1. Install Claude Code: https://claude.com/claude-code (desktop app or terminal).
2. Install Node.js 20 or newer: https://nodejs.org
3. Sign in to GitHub and get added as a collaborator on the repository.
4. In Claude Code, say: *"Clone the khokhar-lab-site repository from GitHub and open it."*

**Every time you want a change:**

1. Open the `khokhar-lab-site` folder in Claude Code.
2. Say what you want in plain English, for example:
   - "Add Jane Doe as a new MSc student. Her photo is jane.jpg on my Desktop. Her bio: …"
   - "Move Hannah Nicholson to alumni. She's now a PhD student at McGill."
   - "Add a news post for June 2027: Kendra won best poster at CAN."
   - "Add this paper to publications and feature it: [paste the citation]."
   - "Add these three photos to the gallery under Lab life."
3. Say: *"Show me a preview."* Have a look at http://localhost:4321.
4. When it looks right, say: *"Check it builds and push it."* The live site updates a minute later.

Claude reads `CLAUDE.md` in this folder, which tells it the lab's rules (no deleting people,
photo framing, privacy, check the build before pushing).

## Option 2: edit on GitHub in the browser

1. Go to the repository on github.com and open the file from the table in `README.md`.
2. Click the pencil icon, copy an existing entry, paste it and change the text between the quotes.
3. Click **Commit changes**. The site rebuilds by itself.

## A simple routine that works

- Keep one shared Google Doc called "Website updates". Lab members add requests there
  (new people, papers, news, photos).
- Once a month, the site owner opens Claude Code and works through the list.

## Who to ask

- Lab manager / site owner: _to be decided with Hakan and Dr. Khokhar_
- Domain (khokharlab.com) and DNS: _to be confirmed_
- Original build: the Dopaminions MMS capstone group, Western University (2026)
