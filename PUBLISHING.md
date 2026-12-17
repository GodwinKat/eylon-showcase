# Publishing this showcase

This folder is designed to be copied into a **new public GitHub repository** without exposing
the private app, API keys or personal data.

## Before you publish

1. Keep the live links current. The README and Pages site reflect the **closed beta showcase**
   (16 Dec 2026):
   - showcase site / theme lab — <https://godwinkat.github.io/eylon-showcase/>
   - 32-second ad — `assets/eylon-ad.mp4` (poster + preview GIF in `assets/`)
   - app builds (PC, iPhone PWA, Android APK) are **closed beta, invite-only**: never link public
     APK/PWA/installer downloads or the old Netlify download pages from this repo.
   - When a new version ships, update the version badge, "What's new" sections and the status
     table together; keep distribution details private.
   - Never commit app binaries (APK, EXE, ZIP, PWA bundle) to this repository.
2. Check every screenshot for personal data. Current files use QA captures with
   synthetic/demo fixtures (sample bracket, smartwatch PCB, public test phrases, seeded demo
   memories). Inspect new images before publishing; never add real memories, chats, Us
   records, cases, keys, tokens or personal paths.
3. If your GitHub username or repository name is not `GodwinKat/eylon-showcase`, update the
   GitHub links in `README.md` and on the gh-pages site with your real repo URL.
4. Run the safety check. The main repo's script scans its own `showcase/` folder, so point its
   `SHOWCASE`/`ROOT` at this checkout (or run the same regex list over this repo):

   ```powershell
   python scripts\check_showcase.py
   ```

   It scans the showcase text for API-key patterns, `.env`, personal paths, emails and data
   files. Also scan the `gh-pages` branch text and the filenames under `assets/` / `screenshots/`,
   and confirm no app download URLs (`netlify`, `downloads/`, `.apk`, installers) are present.
5. Optionally run:

   ```powershell
   node scripts\check.mjs
   ```

## Create the repository

1. On GitHub: **New repository** → name it e.g. `eylon-showcase` → **Public** → do **not**
   initialize with README (you already have one).
2. On your machine:

   ```powershell
   mkdir C:\path\eylon-showcase
   Copy-Item -Recurse <path-to-main-repo>\showcase\* C:\path\eylon-showcase\
   cd C:\path\eylon-showcase
   git init
   git add .
   git status
   ```

3. **Read `git status` before committing.** You should see only:
   `README.md`, `SECURITY.md`, `LICENSE`, `PUBLISHING.md`, `assets/…`, `.gitignore`.
   If you see `.env`, `config.json`, `user_profile.json`, a database, or any app source,
   stop and remove it.
4. Commit and push:

   ```powershell
   git commit -m "E.Y.L.O.N showcase"
   git branch -M main
   git remote add origin https://github.com/YOURNAME/eylon-showcase.git
   git push -u origin main
   ```

## After publishing

- Set the **social preview** to `assets/social-preview.png` (repository Settings → General). **Repo social preview is a manual upload** — the Pages/README/meta images update automatically from `assets/social-preview.png`; re-upload it in Settings after replacing the file (17 Dec 2026: closed-beta + voices card).
- Add repository **topics**: `local-first`, `local-ai`, `offline`, `privacy`, `electron`,
  `knowledge-base`, `personal-ai`, `windows`, `pwa`.
- Edit the **About** description:
  “A private, local-first AI cockpit for your PC and phone. Closed beta showcase: 32s ad, real
  UI captures, CAD/PCB/Make review, Voice Lab, Co-Play & Us. App builds invite-only; source private.”
- Turn on **Discussions** if you want suggestions without noisy issues.
- The Public showcase now includes a **Hear the voices** section (`#voices`) with rendered samples in `assets/voices/`; keep audio links to the showcase, never to app builds/downloads.
- Add a GitHub Sponsors link in Settings → Sponsors (optional; secondary to the waitlist).
- Do **not** enable “Source code” expectations: README says source is private; keep the
  repository a showcase.

## For Hacker News / Product Hunt

- Lead with the **public showcase**: the 32-second ad, real UI captures and honest feature notes.
- Be explicit that app builds (PC, iPhone PWA, Android) are **closed beta, invite-only** — no public
  downloads — and that the waitlist is for invites and release updates.
- State that the source and builds are private, and limits are listed honestly.

## If you later open-source anything

Do not publish the main app until the licence audit is resolved (GPL/non-commercial
dependencies, third-party data terms). A small standalone utility or the offline-wiki
answering module could be open-sourced separately **after** its dependencies are clean and
the app's own licence is updated.
