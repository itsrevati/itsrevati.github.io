# Revati's website: how to run it, edit it and put it live

Everything here is plain files (HTML, CSS, JavaScript, a font and a few images). There's nothing to install or build. GitHub Pages serves the files exactly as they are.

---

## Step 1: Put these files in your GitHub Pages repository

Your live site comes from the repository named **`itsrevati.github.io`** on GitHub. The name has to match your GitHub username exactly. If your username is different, the repository is `<your-username>.github.io`.

**If you already have that repository on your Mac** (it might be your `revati-site` folder):

1. Open VS Code → **File → Open Folder…** → choose that folder.
2. Keep a copy of the old site, just in case. Open the terminal (**Terminal → New Terminal**) and run:
   ```
   git checkout -b old-site
   git push -u origin old-site
   git checkout main
   ```
   (If the last line errors, your main branch is probably called `master`: run `git checkout master` instead.)
3. Delete the old site's files from the folder, but **not** the hidden `.git` folder.
4. Copy everything from this download into the folder, including the hidden `.nojekyll` file. In Finder, press **⌘⇧.** to show hidden files.

**If you don't have it on your Mac yet:**
```
git clone https://github.com/itsrevati/itsrevati.github.io.git
```
Then follow steps 1–4 above in the new folder.

> Shortcut: open the folder in VS Code, start Claude Code, and say *"Back up the current site to a branch called old-site, replace it with the files in ~/Downloads/revati-site, and show me before you push."*

## Step 2: Preview it on your Mac

Either:
- Install the **Live Server** extension in VS Code, right-click `index.html` → **Open with Live Server**; or
- In the VS Code terminal, run `python3 -m http.server 8000` and open http://localhost:8000.

Check the homepage flashlight, the sun's eyes and the clue box (try typing *you're hired*). Then resize the window narrow to see the phone layout.

## Step 3: Put it live

In the VS Code terminal:
```
git add .
git commit -m "New hand-drawn site"
git push
```
(Or use the **Source Control** panel on the left: write a message, click **Commit**, then **Sync**.)

Then on GitHub, open the repository → **Settings → Pages** and check that **Source** is *Deploy from a branch*, with branch **main** and folder **/ (root)**. After a minute or two the site is live at **https://itsrevati.github.io**.

Every later `git push` updates the live site the same way.

## Step 4: Edit the content with Claude Code

Open this folder in VS Code and start Claude Code. It reads `CLAUDE.md` automatically, so it already knows the design rules, your voice and what's left to fill in. Things you can ask:

- *"List every [PLACEHOLDER] on the site."*
- *"Here's my email and LinkedIn, put them in everywhere they're needed."*
- *"Add my favourite books to the reading section on the person page: …"*
- *"Here's my Ash Center contribution, rewrite deep dive 3 in my voice: …"*
- *"I've added robot.png to assets/img/icons, swap it in for the robot doodle on the homepage."*
- *"Preview the site and check it on a phone-sized screen."*

The master copy of your content is still the **Website content workbook** doc on claude.ai. Draft there, then paste into Claude Code.

## What's where

| File | What it is |
|---|---|
| `index.html` | Homepage |
| `work.html` | The work: timeline, four things I'm proud of, contact |
| `person.html` | The person: bio, portrait, user manual, obsessions |
| `world.html` | The world: manifesto, workshop, drawings, now |
| `assets/css/site.css` | Colours, fonts and shared styles |
| `assets/js/site.js` | Flashlight, drifting doodles, sun's eyes, clue |
| `assets/fonts/` | Your handwriting font (`RevatiHand.ttf` is the master copy) |
| `assets/img/` | Portrait, favicon, and later your icon drawings |
| `BRAND_BRIEF.md` | The design and voice rules |
| `CLAUDE.md` | Instructions Claude Code reads automatically |
