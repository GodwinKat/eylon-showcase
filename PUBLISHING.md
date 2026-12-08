# Publishing this showcase

This folder is designed to be copied into a **new public GitHub repository** without exposing
the private app, API keys or personal data.

## Before you publish

1. The README currently uses **“watch this repo / waitlist coming soon”** so it can be
   published without dead links. When the waitlist is live:
   - add the waitlist URL to the top status block and the “Join the beta” section
   - optionally add Ko-fi/GitHub Sponsors links in the support section
2. Check every screenshot for personal data. Current files use demo/synthetic content, but
   inspect them yourself before publishing.
3. If your GitHub username or repository name is not `GodwinKat/eylon-showcase`, update the
   two GitHub links in `README.md` with your real repo URL.
4. Run the safety check from the main repo:

   ```powershell
   python scripts\check_showcase.py
   ```

   It scans the showcase text for API-key patterns, `.env`, personal paths and data files.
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

- Set the **social preview** to `assets/social-preview.png` (repository Settings → General).
- Add repository **topics**: `local-first`, `local-ai`, `offline`, `privacy`, `electron`,
  `knowledge-base`, `personal-ai`, `windows`, `pwa`.
- Edit the **About** description:
  “A private, local-first AI cockpit for your PC — local chat, offline knowledge with
  citations, and a phone companion.”
- Turn on **Discussions** if you want suggestions without noisy issues.
- Add a GitHub Sponsors link in Settings → Sponsors (optional; secondary to the waitlist).
- Do **not** enable “Source code” expectations: README says source is private; keep the
  repository a showcase.

## For Hacker News / Product Hunt

- Use a **usable beta or a strong demo video**, not the showcase alone.
- Link the waitlist only after people can see value.
- Be explicit that the source is private and the build is early.

## If you later open-source anything

Do not publish the main app until the licence audit is resolved (GPL/non-commercial
dependencies, third-party data terms). A small standalone utility or the offline-wiki
answering module could be open-sourced separately **after** its dependencies are clean and
the app's own licence is updated.
