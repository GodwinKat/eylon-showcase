# E.Y.L.O.N

### A private, local-first AI cockpit for your PC.

**Local chat · offline knowledge with citations · phone approvals · CAD · security tools · automation**

![private beta](https://img.shields.io/badge/status-private%20beta-f5b642?style=flat-square)
![platform](https://img.shields.io/badge/platform-Windows%2010%2F11-0ea5e9?style=flat-square)
![local-first](https://img.shields.io/badge/local--first-yes-3ddc97?style=flat-square)
![source](https://img.shields.io/badge/source-private-64748b?style=flat-square)

**Live theme lab:** [godwinkat.github.io/eylon-showcase](https://godwinkat.github.io/eylon-showcase/) — click through the HUD themes and watch the ad.

> **Status: private beta.** This repository is a **showcase**: screenshots, product tour and documentation.
> The application source is private and is not included here. There is no download yet.
>
> **The waitlist is live.** Join the founder beta — no payment, no download yet.
>
> [**Join the founder waitlist →**](https://godwinkat.github.io/eylon-showcase/)

![E.Y.L.O.N product tour](assets/demo.gif)

## Watch the 32-second ad

[![E.Y.L.O.N ad](assets/ad-preview.gif)](assets/eylon-ad.mp4)

**[▶ Watch with sound →](assets/eylon-ad.mp4)** · 1080p · music only · every frame captured from the running app.

---

## What's new in the beta

The last cycle connected *asking* to *making*, added a Make studio window and a visible goals/autonomy loop, and moved privacy from a promise to an enforced default.

| | |
|---|---|
| ![printable terrain](assets/screenshots/feature-terrain.png) | ![plate composer](assets/screenshots/feature-plate.png) |
| **Ask for an object, get a printable file.** A terrain generated in Blender, exported as a solid STL, previewed and ready for a slicer. | **One plate, not one part at a time.** Multiple parts are packed on one bed, rotated to fit, and handed to the slicer - the example above sliced to 2h 02m · 52.5 g · 99 layers. |

### Inside the new interface

| Make studio | Plate composer |
|---|---|
| ![Make / Print Studio](assets/screenshots/interface-make.png) | ![Plate composer in the Make studio](assets/screenshots/interface-make-plate.png) |
| **From a sentence to a printable build.** Describe a terrain or pick a preset; the studio runs Blender, renders a preview, composes the plate and asks PrusaSlicer for a real estimate. | **Two parts, one bed, one estimate.** Pick generated parts, set the bed and gap, slice once; rotation-to-fit and overflow are reported. |

| Goals & autonomy | Dawn Brief |
|---|---|
| ![Mind window with goals and autonomy](assets/screenshots/interface-mind.png) | ![Dawn Brief](assets/screenshots/interface-dawn.png) |
| **Goals and the autonomy ladder, in the Mind window.** Add goals, edit the next step, mark done or delete, and see what the night shift prepared - each action with an undo button. | **The morning brief** reports what happened while you slept; run the shift on demand and undo the prepared action with its undo button. |

| Security & memory | 13 themes, every profile |
|---|---|
| ![Security and memory settings](assets/screenshots/interface-settings.png) | ![HUD theme cycle](assets/screenshots/interface-themes.gif) |
| **Launch PIN, consent and privacy controls** in one place. | **Obsidian, Aurora, Sakura and Cyber-Doll** shown; all 13 styles are independent of companion mode. |

*Theme reel as video: [interface-themes.mp4](assets/interface-themes.mp4).*

### A guided way to add an online brain

Bring-your-own-key is now a menu, not a scavenger hunt. **Keys → Get online AI** (or Settings → AI Link →
Get a key) walks through:

- choosing a provider — **DeepSeek** (best value: Flash from $0.15/$0.60 per 1M tokens off-peak, 1M context,
  tools and vision), **Gemini** (free tier to start), **OpenRouter** (one key, many models), **OpenAI**
  (flagship GPT models) or **Local GPU** (no key, no bill);
- direct buttons to the provider's own sign-up, top-up and API-key pages, with a pricing snapshot;
- pasting the key (saved only to this PC's `.env`, never returned to the UI);
- a real test — model list plus balance where the provider exposes it (DeepSeek balance, OpenRouter credits);
- picking a model and switching the active brain, then sending a test message.

E.Y.L.O.N takes no cut and never sees the card or the key. Prices checked 14 Dec 2026 — providers change them.

### 3D printing, end to end

- **Make / Print Studio** - the same pipeline as a HUD window: terrain presets, preview render, plate composer,
  real slicer estimate, job history and open-folder.
- **Plate composer** - packs several parts on one bed, rotates parts that only fit sideways, reports
  anything left over instead of dropping it, and passes the plate to PrusaSlicer.
- **Blender headless** - terrain generation (hills, mountains, dunes, canyon, islands), model renders,
  and a guarded script runner, all offline on the local GPU.
- **Make-and-print** - one sentence becomes a generated mesh, a preview, a composed plate and a real
  print estimate. Failed stages report themselves; a failed slice keeps the plate.

### Autonomy, with a budget and an undo

A night shift may climb one rung per run: observe, suggest, or prepare a reversible artifact (a plan
or a terrain study). It is capped by a daily budget and a per-goal cooldown, reports in the morning
brief, and every prepared action carries an undo id. There is no setting that lets it act
irreversibly, message people, or change config on its own.

### Privacy and security, enforced

- The local API binds to **loopback only** unless phone access is explicitly enabled.
- Model traffic is checked against a fixed **destination allowlist** before a request is built.
- Sensitive stores are **DPAPI-encrypted** at rest; screenshots and logs have a retention sweep.
- A launch PIN, an audit trail, and a release checker that refuses a package still carrying private
  configuration or data.
- No API keys, `.env` files, personal profiles or app data are published in this repository.

### A voice that performs

Local Kokoro speech with expression-aware pacing, word-boundary breaths, close-mic delivery for
optional modes, loudness normalisation, and per-persona expressiveness that learns from which lines
you replay or interrupt - offline, no cloud TTS.


## What it is

Most AI apps are a chat box that sends your work to someone else's cloud.

E.Y.L.O.N is a desktop cockpit for people who actually use their machine:

- **Local-first chat** — run local models with Ollama, or bring your own cloud API keys. A guided setup (**Keys → Get online AI**) walks through buying provider credit, creating a key, testing it and switching; DeepSeek is the best value, Gemini has a free tier, and nothing is uploaded unless you configure and use that provider.
- **Offline knowledge that answers** — ask installed Wikipedia/Wikivoyage/medical archives and get an answer with **numbered sources**.
- **Trip & study modes** — build a cited Wikivoyage itinerary, or turn reference material into study cards.
- **Phone companion** — pair the PWA and approve sensitive desktop actions from your phone.
- **A real cockpit** — command bar, CAD/3D, security and privacy tools, camera/motion, smart home, automation, world briefs.
- **Calm by default** — a quiet home screen for daily use; the tactical HUD is optional.

## See it

| Offline answers | Plan a trip |
|---|---|
| ![offline answer](assets/screenshots/offline-answer.png) | ![trip planner](assets/screenshots/trip-planner.png) |

| Study mode | Phone approval |
|---|---|
| ![study cards](assets/screenshots/study-cards.png) | ![phone approval](assets/screenshots/phone-approval.png) |

| Command bar | First run |
|---|---|
| ![command bar](assets/screenshots/command-bar.png) | ![first run](assets/screenshots/first-run.png) |

The GIF above is a **static product tour** built from real screenshots of the current private beta.

## Theme gallery

The HUD is not one fixed look. Switch between tactical amber, frosted glass, a light control
room, pink pixel-glass and a green terminal without changing how the app works. Aero,
Cyber-Doll and Pixel OS live in Settings too - every theme is available to every profile,
independent of companion mode.

| Obsidian | Aurora | Daylight |
|---|---|---|
| ![Obsidian theme](assets/screenshots/theme-obsidian.png) | ![Aurora theme](assets/screenshots/theme-aurora.png) | ![Daylight theme](assets/screenshots/theme-daylight.png) |

| Sakura | CRT | Cyber-Doll |
|---|---|---|
| ![Sakura theme](assets/screenshots/theme-sakura.png) | ![CRT theme](assets/screenshots/theme-crt.png) | ![Cyber-Doll theme](assets/screenshots/theme-cyberdoll.png) |

*Click the theme cards on the site to recolor it live; all 13 styles are in Settings for every profile.*

![HUD theme showcase](assets/theme-lab.gif)

**Theme tour:** the [32-second ad](assets/eylon-ad.mp4) cycles through the HUD themes with the
synthesized soundtrack. The live theme switcher is on the waitlist site.

## A 3D world, not a flat map

Drag the globe, zoom into a city, switch layers, then drop to satellite ground view with 3D
buildings and routes.

| Global 3D telemetry | Satellite ground view |
|---|---|
| ![3D globe with flights and day/night](assets/screenshots/map-3d-daynight.png) | ![Satellite ground view with 3D buildings](assets/screenshots/map-3d-satellite.png) |

*Map imagery © Esri, Maxar, Earthstar Geographics; labels © CARTO / OpenStreetMap
contributors. Layers shown from the private beta.*

## More from the cockpit

| Satellite ground view | One offline library |
|---|---|
| ![Satellite ground view over Hong Kong](assets/screenshots/live-satellite-ground.png) | ![Offline library with ask, trip and study](assets/screenshots/live-offline-library.png) |

The ground view is the same map stack from orbit to street level, with 3D buildings and nearby
places. The offline library is the whole local knowledge workflow: catalogue, ask with
citations, plan a trip, study cards.

## What makes it different

### Local-first, not cloud-first
Chats, memory, projects, archives and activity logs live on your disk. Phone pairing uses
your own connection. Cloud AI is optional and uses your own keys.

### Answers you can check
The offline library does not just search: it answers from installed archives and cites the
article. If the installed archive cannot support an answer, it says so instead of guessing.

### Your phone can approve
When the desktop asks permission for a sensitive action, the paired phone shows the tool
call and lets you approve or deny. No vendor push account required while the PWA is open.

### Built for inspection
A profile consent surface ("what Eylon knows about you"), a local activity log and clear
privacy controls. You can see, edit or forget what it remembers.

## What it is not (yet)

- **Not on sale.** The commercial edition is not available; the build and legal paperwork are
  still being cleaned up.
- **Not open source.** This repo is a showcase; the app source is private.
- **Not a cloud service.** There is no account, no subscription and no hosted data store.
- **Not finished.** Some advanced integrations are being rebuilt. Features shown may change
  before the beta.
- **Windows first.** The phone companion is a PWA.

## Privacy

- Local-first by default.
- Bring your own API keys; no keys are included in this repository.
- No ads, no data broker, no vendor cloud account required to start.
- Local data controls: profile memory, activity log, reset/purge.

## Current status

| Area | State |
|---|---|
| Desktop HUD | private beta |
| Local chat / Ollama | working |
| Offline wiki Q&A + citations | working |
| Trip / study modes | working |
| Phone approvals | working |
| 3D printing pipeline (plate composer + Blender) | working in this beta |
| Approval-gated autonomy + goals | working in this beta |
| Privacy/security hardening | working in this beta |
| Voice engine | working in this beta |
| Commercial edition | in progress |
| Public download | not yet |

## Join the beta

The first cohort is invite-only. The waitlist is live now — free to join, no payment:

**[Join the founder waitlist →](https://godwinkat.github.io/eylon-showcase/)**

1. Join the waitlist.
2. Watch for an invite email.
3. Try it, break it, tell me what is missing.

Product invitations are separate from any optional support.

## Support the build (optional)

Donation links are not live yet. When they are, support will be voluntary and **will not buy
the product, a licence or early access**. Nothing on this page is a paid offer.

## Security

- No API keys, `.env` files, personal profiles, chat history or app data are published here.
- Please do not open a public issue for a security report; use GitHub's **Security →
  Report a vulnerability** (private advisory).
- The screenshots are from the current build and use demo/synthetic data where relevant.

## Repository contents

```
README.md               this page
SECURITY.md             how to report vulnerabilities
LICENSE                 showcase content licence
PUBLISHING.md           how to publish this repo safely
assets/demo.gif         product tour
assets/social-preview.png
assets/screenshots/     real app screenshots (including printing previews)
```

## Credits

- Wikipedia/Wikivoyage screenshot content © Wikimedia contributors, licensed under
  [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). The app itself is not
  affiliated with or endorsed by Wikimedia.
- Map imagery in the 3D screenshots © Esri, Maxar, Earthstar Geographics; labels © CARTO /
  OpenStreetMap contributors. The app is not affiliated with or endorsed by them.
- The E.Y.L.O.N mascot and UI screenshots are original work by the project author.
- This repository's own text and original artwork are licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) unless stated otherwise.
- Application source and binaries remain proprietary and all rights are reserved.

## Contact

- [Join the founder waitlist](https://godwinkat.github.io/eylon-showcase/).
- Use **Discussions** for product questions or feedback.
- Security reports: GitHub **Security → Report a vulnerability** only.
