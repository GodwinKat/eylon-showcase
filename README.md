# E.Y.L.O.N

### A private, local-first AI cockpit for your PC.

**Local chat · offline knowledge with citations · phone approvals · CAD · security tools · automation**

> **Status: private beta.** This repository is a **showcase**: screenshots, product tour and documentation.
> The application source is private and is not included here. There is no download yet.
>
> **Watch this repository** for beta invitations — the public waitlist is opening soon.
>
> [**Watch for beta updates →**](https://github.com/GodwinKat/eylon-showcase)

![E.Y.L.O.N product tour](assets/demo.gif)

---

## What it is

Most AI apps are a chat box that sends your work to someone else's cloud.

E.Y.L.O.N is a desktop cockpit for people who actually use their machine:

- **Local-first chat** — run local models with Ollama, or bring your own cloud API keys.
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
| Commercial edition | in progress |
| Public download | not yet |

## Join the beta

The first cohort is invite-only. The **waitlist will be announced here first**; watch this
repository so you don't miss it. When it opens, joining will be free and no payment will be
collected.

1. **Watch** this repository (Watch → Custom → Releases/Discussions).
2. Wait for the waitlist announcement.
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
assets/screenshots/     real app screenshots
```

## Credits

- Wikipedia/Wikivoyage screenshot content © Wikimedia contributors, licensed under
  [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). The app itself is not
  affiliated with or endorsed by Wikimedia.
- The E.Y.L.O.N mascot and UI screenshots are original work by the project author.
- This repository's own text and original artwork are licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) unless stated otherwise.
- Application source and binaries remain proprietary and all rights are reserved.

## Contact

- Watch this repository for the waitlist announcement.
- Use **Discussions** for product questions or feedback.
- Security reports: GitHub **Security → Report a vulnerability** only.
