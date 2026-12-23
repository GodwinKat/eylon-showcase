# E.Y.L.O.N

### A private, local-first AI cockpit for your PC — and now your phone.

**Local chat · offline knowledge with citations · CAD / PCB / Make review · Voice Lab · Co-Play & Us · phone companion**

![closed beta](https://img.shields.io/badge/status-closed%20beta%20%C2%B7%20showcase-ffc46b?style=flat-square)
![platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20%2B%20iPhone%20PWA%20%2B%20Android-0ea5e9?style=flat-square)
![local-first](https://img.shields.io/badge/local--first-yes-3ddc97?style=flat-square)
![source](https://img.shields.io/badge/source-private-64748b?style=flat-square)
![latest](https://img.shields.io/badge/fresh-23%20Dec%202026%20upgrades-f5b642?style=flat-square)

**Closed beta showcase — public now; app builds are invite-only:**
[32-second ad](#watch-the-new-32-second-ad) ·
[hear the voices](#hear-the-voices) ·
[what's new](#whats-new) ·
[theme lab](https://godwinkat.github.io/eylon-showcase/) ·
[waitlist](https://godwinkat.github.io/eylon-showcase/#join)

> **This repository is a showcase.** Screenshots, product tour and documentation only — the
> application source is private and is not included here. No API keys, `.env` files, personal
> profiles, chat history or app data are published here.
>
> **Closed beta — no public downloads.** The Windows desktop app, iPhone PWA and Android APK are
> in private closed beta and shared only with invited testers. Nothing in this repository or on
> the showcase site is an app download: builds, installers, APKs and PWA links are not posted
> publicly. The [founder waitlist](https://godwinkat.github.io/eylon-showcase/#join) is for
> invites and release updates.
>
> **16 December 2026 showcase update:** **v0.31 “Phone Upgrade”** (iPhone PWA v4.0.1 + Android
> v0.15.0) and **v0.30 “Craft & Speed”** (CAD/PCB/Make 2.0, Voice Lab 2.0, Co-Play & Us 2.0,
> Memory & Data 2.0, Ideas & Coach 2.0, Performance Center, Academy 2.2 and the 15-film reel).
> iPhone **v4.0.1** makes **English the default** (廣東話 and 简体中文 remain one tap away) and ships
> service worker v9. v0.31 adds no new demo films — the reel stays at 15 films (7 v0.30 + 8 v0.29);
> there is a **new 32-second ad** below. The builds themselves are invite-only.

![E.Y.L.O.N product tour](assets/demo.gif)

*Static product tour from an earlier build; the v0.30 desktop and v0.31 phone captures below are current.*

## Watch the new 32-second ad

[![E.Y.L.O.N ad](assets/ad-preview.gif)](assets/eylon-ad.mp4)

**[▶ Watch with sound →](assets/eylon-ad.mp4)** · 32s · 1080p · original synthesized score · kinetic type over real UI captures from the running apps. No paid TTS, no licensed audio, no cloud.

*Updated 17 Dec 2026: the first 28 s are unchanged; the end card now points to the **closed-beta showcase and the voices** — app builds are invite-only, no public downloads.*

---

## Hear the voices

Four GPT-SoVITS clones rendered live on the PC — the new default **CARETAKER** and the persona voices:

| Voice | Listen | Character |
|---|---|---|
| **CARETAKER** · new default | [caretaker.mp3](assets/voices/caretaker.mp3) · 8.4 s | warm, unhurried |
| **VELVET** | [velvet.mp3](assets/voices/velvet.mp3) · 11.4 s | smooth, low, teasing |
| **YANDERE** | [yandere.mp3](assets/voices/yandere.mp3) · 10.1 s | intense, devoted |
| **TSUNDERE** | [tsundere.mp3](assets/voices/tsundere.mp3) · 7.7 s | flustered, sharp |

▶ **Audio players:** [godwinkat.github.io/eylon-showcase/#voices](https://godwinkat.github.io/eylon-showcase/#voices)

Rendered from the app's real reference clips with the local GPT-SoVITS bridge — no cloud TTS, no paid voices. The portable closed-beta PC demo can install the same engine live through the optional **HD Voices pack**; the [Voice Showcase page](https://godwinkat.github.io/eylon-showcase/#voices) also carries the 32-second ad and current captures.

---

## What's new

### 23 December 2026 — Five painted companions + cockpit refresh (showcase notes only)

**Meet Nova, Ivy, Ren, Mira and Kai** — five original painted companions created with the free-credit studio and brought into ELYON as animated holo-portrait rigs. They have breathing float, voice-reactive glow, expression veils, floating particles, a live state ribbon and the existing poke/pat/tickle reactions, caretaker voice lines and achievements. Pick them in **Avatar Studio**; existing Classic, Rose and 3D rigs are untouched.

| Companion | | Companion | |
|---|---|---|---|
| <img src="assets/avatars/nova.webp" alt="Nova (Astral)" width="210"> **Nova · Astral**<br>Celestial archivist — lavender-silver hair, cyan eyes, midnight constellation cloak. | <img src="assets/avatars/ivy.webp" alt="Ivy (Atrium)" width="210"> **Ivy · Atrium**<br>Botanical caretaker — mint hair with blossoms, moss/cream garden dress and brass watering can. | <img src="assets/avatars/ren.webp" alt="Ren (Butler)" width="210"> **Ren · Butler**<br>Silver-haired butler — charcoal tailcoat, gold waistcoat, white gloves and tea tray. | <img src="assets/avatars/mira.webp" alt="Mira (Detective)" width="210"> **Mira · Detective**<br>Neo-noir private detective — violet-streaked bob, trench coat and brass magnifier. |
| <img src="assets/avatars/kai.webp" alt="Kai (Sky Courier)" width="210"> **Kai · Sky Courier**<br>Sky-mail courier — teal flight jacket, brass buckles, letter satchel and sunset harbor. | | | |

> **Showcase only.** These are original showcase artwork and feature notes — no app source, installer, APK/PWA link, demo account or public live demo is published here. ELYON remains a private closed beta; request a PC invite through the [waitlist](https://godwinkat.github.io/eylon-showcase/#join).

**Also new this refresh**

- **Quick Actions** — Alt+Q or Ctrl+K → `/quick` opens a searchable command deck: Daily Flow, Focus 25 / Break 5, Voice Studio, Quick Translate, Appearance, Mods, Guest Mode and Clipboard Butler. Real panel-open checks and timers with honest success/error feedback.
- **Clipboard Butler** — `Clip` pill reads your clipboard on click, then clean/sort/dedupe/title-case, extract links or emails, pretty-print JSON, copy, send to Translate or read aloud with the local caretaker voice. Recents are opt-in and stay on your PC.
- **Screenshot Translate** — `Scan` pill / Ctrl+K → `/scan`: choose, paste or drop a screenshot; Cloud Vision extracts text and Cloud Translation translates up to 4,000 characters into nine languages. Images are sent only on request and are not stored by ELYON.
- **Focus Soundscapes** — `Sounds` pill: Rain, Forest, Deep ocean, Fireplace, Night café and Silence — generated locally with Web Audio, with volume and a 15/30/60-minute sleep timer that fades out. No audio downloads.
- **Quick Translate + Daily Flow** — nine languages, auto-detect, swap, copy, local recent history; Daily Flow translates its actual briefing narrative on demand and toggles original/translated without another request.
- **Notification Center upgrade** — search, urgent-first sorting, live relative timestamps, per-row copy, keyboard navigation, opt-in chime and clearer empty/filtered states.
- **Phone Quick Translate** — the paired phone Tools screen now has a Quick Translate card that uses the PC's translation credit endpoint, with auto-detect, nine languages, swap/copy and friendly offline/pairing errors.
- **Community Workshop** — hosted infrastructure with Cloud Storage persistence, accounts, comments, ratings, reports and moderation is live in the closed-beta rollout; three official starter packs are seeded. Public showcase pages do not link a demo account or app download.


### v0.31 — Phone Upgrade (no new demo)

The phones catch up with the PC. **iPhone PWA v4.0.1** (English-first default; 廣東話 + 简体中文 selectable) and **Android v0.15.0** now call the PC's
real voice pipeline, search and read the web safely, run curated PC tools, and stream chat
replies — on top of the v0.30 desktop cockpit. A new additive `/phone/*` PC API backs the phone
features; old routes and paired-PC flows are untouched.

> **Closed beta:** the iPhone PWA and Android APK are shared privately with invited testers —
> there are no public download links here. The captures below are from the current builds.

| iPhone showcase | Android showcase | Watch the ad |
|---|---|---|
| [Voice Studio](assets/screenshots/v031-iphone-voice-studio.jpg) · [Chat](assets/screenshots/v031-iphone-chat.jpg) | [Voice Studio](assets/screenshots/v031-android-voice-studio.jpg) · [Web](assets/screenshots/v031-android-web.jpg) | [32-second ad →](assets/eylon-ad.mp4) |

#### Voices as good as the PC

- Phones call the **PC's actual voice pipeline** instead of a one-size bridge: full delivery
  shaping, persona/style, lexicon, and the **PC's effective rate/pitch including overclock —
  ≈ 1.4948 / 1.1286** (base config × persona ≈ 1.1155 / 0.99; raw 1.15 / 1.0). Profiles expose
  base vs effective so you can choose.
- **Profiles**: PC default, GPT-SoVITS clones, Windows SAPI, Kokoro/Piper where available,
  Voice Lab profiles, and **opt-in PC Cantonese neural (Edge online)** — clearly labelled online
  and off by default. No cloud TTS by default.
- **Streaming**: sentences are rendered as they finish and streamed as prefetch-friendly chunks;
  audio unlock, no-gap queue, stop/barge-in and per-voice preview. Fallback chain: PC stream →
  single PC TTS → legacy bridge → local **Sin-ji** on iPhone (Cantonese kept; no Mandarin
  substitution) / **native Android TTS**, now language, rate, pitch and voice aware with a
  `zh-HK` guard.
- **No intimacy/ASMR/whisper modes** on the phone voice endpoints, and no config writes from a
  preview.

#### Real web on your phone — search + safe Reader

- **PC-powered search** (DuckDuckGo HTML → Bing RSS → Wikipedia fallback) with sanitized
  results, rate limits and no key or AI call.
- **Safe Reader**: public `http(s)` only; every redirect hop is validated (max 4); private,
  loopback, link-local, CGNAT, metadata and user-info URLs are blocked; content-type, size and
  time caps; plain text only — no cookies, scripts, forms or cache.
- **Open in browser · copy/share · Ask Eylon** (prefills the page as chat context) · **Save to
  Memory**, plus local history and bookmarks on the phone. iPhone also falls back to
  Wikipedia/Safari search; Android keeps its standalone search fallback.
- **No browser agent on phones**: the PC's Gemini computer-use browser view is not exposed to
  v0.31 phones. Browser parity here means search + read + open, safely.

#### PC tools in your pocket

- **PC Tools hub** on both phones: **42 curated PC actions** (10 manual + 32 utilities —
  calculator, password, energy, system, HK Observatory, bus ETA, deals, DNS, UUID, unit
  conversion, …), strictly allowlisted; no generic tool runner.
- **Offline 10-tool toolbox** that runs on the phone with no PC and no network.
- **Read-only PC cards**: Memory/Data overview, Ideas board, Coach tracks/plans, Voice Lab
  profiles/leaderboard, Fabrication review jobs + pack downloads, and a searchable read-only
  **556-tool catalog** (source paths stripped).
- Existing Companion / Insights / Play / Us / Capture flows stay. **Pro surfaces are read-only**
  on phones: nothing there can print, order, trade, edit cases, change keys or clean caches.

#### Overall phone upgrade

- **iPhone PWA v4.0.1 (English-first)**: English default on fresh installs with 廣東話 and 简体中文 still
  selectable and remembered; SSE streaming chat with Stop, 400 fallback and linkified URLs;
  refreshed visual system; Voice Studio, Web/Reader and Tools hub; **service worker v9** (caches
  only the app shell — never PC/auth/live responses); **Learn 12** lessons (3 new static-only);
  backup includes new prefs and excludes tokens; 3 locales; installable from Safari. Also served
  from the PC at `/pwa/`.
- **Android v0.15.0**: upgraded native TTS plugin (language/rate/pitch/voice, start/done/error
  events, `zh-HK` guard, no new dangerous permissions), Voice Studio with PC stream + fallback,
  Web screen, PC Tools hub, **4 themes**, reduced-motion support, 44 px targets, **Learn 13**
  lessons (3 new static-only).

#### Phone captures — real UI, synthetic/demo data

The iPhone captures are from the PWA's **English default** (English-first; 廣東話 and 简体中文 are
selectable), and Android is shown in English. No real memories, chats, Us records, keys or
tokens appear.

| iPhone v4.0.1 · Voice Studio | iPhone v4.0.1 · Streaming chat |
|---|---|
| ![iPhone PWA v4.0.1 Voice Studio with PC profiles loaded](assets/screenshots/v031-iphone-voice-studio.jpg) | ![iPhone PWA v4.0.1 streaming chat reply with a linkified URL and retry actions](assets/screenshots/v031-iphone-chat.jpg) |
| **Voices as good as the PC.** PC profiles loaded, the overclock note in plain language, per-voice preview and the honest Sin-ji fallback. | **Streaming chat.** SSE deltas render as they arrive, links are tappable, and copy / remember / share / retry / read-aloud stay one tap away. |

| iPhone v4.0.1 · Web & Reader | iPhone v4.0.1 · Tools |
|---|---|
| ![iPhone PWA v4.0.1 Web Reader showing a clean article](assets/screenshots/v031-iphone-web.jpg) | ![iPhone PWA v4.0.1 Tools hub with offline toolbox and read-only PC cards](assets/screenshots/v031-iphone-tools.jpg) |
| **Search → read → ask → save.** PC-backed results with Read, open, bookmark and "Ask Eylon"; the safe Reader returns plain text. | **PC tools + an offline toolbox.** Curated PC actions, read-only PC data cards and a calculator that never leaves the phone. |

| Android v0.15 · Voice Studio | Android v0.15 · Web |
|---|---|
| ![Android v0.15 Voice Studio showing PC profiles with effective rate and pitch](assets/screenshots/v031-android-voice-studio.jpg) | ![Android v0.15 Web search with PC-powered results](assets/screenshots/v031-android-web.jpg) |
| **PC-effective values, per-voice preview.** GPT-SoVITS, SAPI, Kokoro/Piper, Voice Lab and opt-in Edge profiles, with native TTS fallback. | **Real search results, safe Reader.** DuckDuckGo/Bing/Wikipedia via the PC; Read here, Ask in chat, share, copy, open; history stays on the phone. |

| Android v0.15 · PC Tools | Android v0.15 · Toolbox hub |
|---|---|
| ![Android v0.15 PC Tools hub with read-only Ideas board](assets/screenshots/v031-android-pc-tools.jpg) | ![Android v0.15 Toolbox hub linking Voice Studio, Web, PC Tools and Learn](assets/screenshots/v031-android-toolbox.jpg) |
| **Read-only PC data.** Actions, Memory & Data, Ideas, Coach and more — the phone never writes keys, config, caches, trades, cases or fab state. | **One hub for the new tools.** Voice Studio, Web, PC Tools and Learn 13 in one place — plus the offline toolbox that needs no PC. |

#### Honest limits (v0.31)

- **PC features need the PC awake, paired and reachable** (same network, or PC-hosted `/pwa/` /
  an HTTPS tunnel where required). When it is off, phones fall back to device TTS, standalone
  search and clear "needs PC" states.
- **Read-only Pro surfaces** on phones; only curated actions can run on the PC. **iPhone's full
  PC-brain socket** (556-tool execution) is a documented v0.32 follow-up — Android keeps its
  existing PC socket. The **Gemini browser agent** is not exposed to phones.
- **Edge Cantonese is online and opt-in**; it needs internet and is labelled. GPT-SoVITS
  Cantonese clones use English reference audio and sound accented; local Sin-ji / native TTS
  remain the offline fallback.
- **Reader limits**: no JS-rendered SPAs, no cookies/forms/auth, 4 redirect hops, ~2 MB / ~6k
  chars, 10 s timeout, text only; no hidden AI summarisation. Search backend availability
  varies.
- **Device QA**: v0.31 QA is browser/Playwright plus desktop Chromium phone viewports; physical
  iPhone/Android hardware testing (audio route, TTS voices, blob save) is still device-pending.
- **No new demo films or ZIP rebuild** for v0.31 — tokens went into the apps. iPhone/Android
  Learn lessons use static stills only.
- **No Apple fee** and no App Store submission; the Android build is a signed beta APK shared
  privately with testers, not a Play Store release. Tester's own AI provider key stays on the device;
  backups exclude secrets.
- **No offensive tooling**: Blue-Team remains detection-only, market tools stay paper-only, and
  nothing on the phone can print, order or trade.

*Deeper detail: the v0.31 feature notes above; the screen captures below are from the same builds.*

---

### v0.30 — Craft & Speed

v0.30 turned the workspace into a **review desk**, a **voice lab**, a **co-play planner**, a
**local-data steward** and a **performance center** — and made the app measurably faster. Every
review surface is deterministic and local; heuristics are labelled as heuristics, and nothing is
ordered, printed, uploaded or certified.

#### Fabrication Suite 2.0 — CAD Studio, PCB Studio, Make Studio

- **CAD Studio 2.0** — REVIEW / DRAWING / EXPORT modes beside the 3D workspace: mesh checks
  (watertight, manifold, degenerate triangles, components, bbox, volume, area), mass & material
  cost across PLA/PETG/ABS/TPU/Al/Steel, estimate or **real PrusaSlicer** slice, DFM checks (bed
  fit, overhang area, thin-feature hints, stability, spec holes), score/grade with “Ready for
  review” / “Needs attention”, an **A3 engineering drawing** (third-angle front/top/right +
  isometric HLR, dimensions, title block, “not for manufacture without review” watermark;
  SVG/PDF/DXF), and an **export pack** with STL/STEP/drawing/settings/review + SHA-256 manifest.
  Sample bracket = **88/B** (62° overhang, 11.34 % overhang area); terrain = **100/A**.
- **PCB Studio 2.0** — REVIEW workspace (Overview / DRC-ERC / Stackup / BOM / Pick & Place /
  Export / Panelisation / History) beside the board workspace: readiness score/grade and
  category sub-scores, findings with recommendations, **real KiCad 10 DRC** where installed,
  2L/4L stackup table with microstrip-impedance heuristic + ampacity, grouped BOM with cost
  overrides and CSV, centroid map + CSV, Gerber/drill validation with SHA-256 manifest +
  `pack.zip`, deterministic panelisation. Real fixtures: `smartwatch` **100/A** (KiCad clean),
  `rp2040` **88/B** (missing QSPI_SCLK net), `usb_buck` **88/B** (12 real KiCad collisions),
  `demo_sensor` **88/B** (6 real KiCad collisions).
- **Make / Print Studio 2.0** — PREFLIGHT mode: mesh preflight, overhang/base area/layer count,
  material & print estimates (PLA/PETG/ABS/TPU; **REAL SLICE** only when PrusaSlicer actually
  ran, otherwise **ESTIMATE**), **G-code safety review** (nozzle/bed max, bounds, filament,
  heater-off checklist — never prints or uploads), **auto-pack** multi-plate planning with
  rotation, utilisation and overflow, print sheet, export pack and job history.
- **Honest boundaries**: DFM/DRC checks are deterministic heuristics for a human reviewer — not
  FEA, not certification, not a fab sign-off. Costs are estimates, not quotes. Nothing is sent
  to a printer, fab, cloud or broker.

| CAD Studio 2.0 — review deck | CAD Studio 2.0 — A3 engineering drawing |
|---|---|
| ![CAD Studio 2.0 design review dashboard for the sample bracket](assets/screenshots/v030-cad-review.jpg) | ![CAD Studio 2.0 A3 engineering drawing sheet with title block and watermark](assets/screenshots/v030-cad-drawing.jpg) |
| **Review before you make.** Mesh checks, mass & cost matrix, DFM findings with a score/grade — the synthetic `bracket` fixture scores **88/B** with an 11.3 % overhang area warning. | **A drawing you can hand over.** Third-angle front/top/right views, isometric HLR, dimensions and a title block — watermarked “NOT FOR MANUFACTURE WITHOUT REVIEW”; SVG/PDF/DXF. |

| PCB Studio 2.0 — design review | PCB Studio 2.0 — stackup & microstrip estimate |
|---|---|
| ![PCB Studio 2.0 design review overview for the smartwatch board](assets/screenshots/v030-pcb-review.jpg) | ![PCB Studio 2.0 2-layer stackup table with controlled-impedance microstrip estimate](assets/screenshots/v030-pcb-stackup.jpg) |
| **Score, then dig in.** The synthetic `smartwatch` fixture scores **100/A** with real KiCad DRC clean; checks are grouped by Electrical / Geometry / Manufacturing / BOM. | **A stackup you can question.** 2L/4L layer table, microstrip Z₀ estimate (**49.3 Ω** for 50 Ω target at 0.3 mm trace) and ampacity reference with explicit assumptions. |

| PCB Studio 2.0 — grouped BOM & cost | Make Studio 2.0 — preflight |
|---|---|
| ![PCB Studio 2.0 grouped BOM with cost overrides](assets/screenshots/v030-pcb-bom.jpg) | ![Make Studio 2.0 preflight for the sample terrain showing 100/A and G-code safety](assets/screenshots/v030-make-preflight.jpg) |
| **BOM with a working estimate, not a quote.** 10 lines / 11 parts / **$7.07** for the smartwatch fixture; edit unit-cost overrides, download CSV; assembly, test, shipping and taxes excluded. | **Preflight before the printer.** The synthetic `sample_terrain` scores **100/A**: watertight, 1,696 triangles, 8.9 g / $0.18 estimate, G-code safety review and auto-pack — labelled ESTIMATE until a real slicer runs. |

#### Voice Lab 2.0

Choose a voice with evidence. **Audition** runs 2–4 candidates (Windows SAPI, GPT-SoVITS when
running) blind — identities are masked until Reveal — with per-candidate audio, duration, TTS
latency, RMS/peak/clipping and 1–5 stars + notes. **Clarity** runs local TTS → local Whisper and
reports real WER, word accuracy, WPM, TTS/STT latency, transcript and expected-vs-heard diff.
**Profiles** (seeded + custom, explicit Apply), **Lexicon** (word → say-as; simple substitution,
not IPA/SSML), **Leaderboard/History** (ratings, wins, latency, clarity; unrevealed holds
excluded; MD/JSON/CSV exports) and **Diagnostics** round it out. Local only — no cloud TTS, no
mock voices, no AI.

| Voice Lab 2.0 — blind audition revealed | Voice Lab 2.0 — clarity test (local Whisper) |
|---|---|
| ![Voice Lab 2.0 audition results comparing Windows SAPI Zira and David with ratings](assets/screenshots/v030-voice-lab-audition.jpg) | ![Voice Lab 2.0 clarity result showing WER 0.0 percent and 100 percent word accuracy](assets/screenshots/v030-voice-lab-clarity.jpg) |
| **Blind, then revealed.** SAPI Zira vs David on identical text; ratings and notes were entered before identities were revealed, then compared side by side. | **A measurable clarity check.** “The quick brown fox jumps over the lazy dog.” → **WER 0.0 % · 100 % word accuracy · 9/9 words · 162.2 WPM** through local Whisper — small-sample, Whisper-dependent, honestly caveated. |

#### Co-Play Studio 2.0 & Us 2.0

A calmer way to spend time together: **Tonight** turns mood / energy / time / mode into four
deterministic plan suggestions, an editable plan with steps and a timer, step check-off and a
recap draft. **Queue** is a shared watch/play/read list; **Rituals** use honest local-date streak
math; **Recaps** compile what actually happened; **Us Book** binds your local Us records into
Markdown / JSON / printable HTML. Everything is local, template-honest and read-only toward Us:
no AI-invented memories, no background notifications, nothing leaves the PC unless you export.

| Co-Play Studio 2.0 — plan editor | Co-Play Studio 2.0 — Tonight suggestions |
|---|---|
| ![Co-Play Studio 2.0 editable evening plan with steps and timer fields](assets/screenshots/v030-coplay-plan.jpg) | ![Co-Play Studio 2.0 Tonight suggestions based on mood, energy and time](assets/screenshots/v030-coplay-tonight.jpg) |
| **A plan is a prompt, not a script.** Edit the title, steps, minutes, mood and mode; save it locally; start it and tick steps off — a recap draft follows. | **“What are we doing tonight?”** Pick mood / energy / time / mode; deterministic suggestions give you a starting point, not a prescription. |

| Co-Play Studio 2.0 — recap from a plan | Us 2.0 — Us Book |
|---|---|
| ![Co-Play Studio 2.0 recap compiled from a completed plan](assets/screenshots/v030-coplay-recap.jpg) | ![Us Book compiled from local Us records into Markdown, JSON and printable HTML](assets/screenshots/v030-us-book.jpg) |
| **Keep what actually happened.** Finish a plan and a recap draft is saved from recorded steps, queue items, rituals and moments — template text, no AI-written memories; download MD/JSON. | **Your story, bound from what you actually kept.** Us Book compiles plans, queue, rituals, recaps and keepsakes into MD/JSON/HTML — template text only, never AI-written memories. |

#### Memory & Data 2.0

A new **DATA STEWARD** tab inside Memory Browser: **Overview** (storage map over 21 areas, counts,
largest items, warnings, scan time/caps), **Memory Health** (unified read-only rows with
provenance, exact + near-duplicate groups, stale/short/pinned, non-destructive keep/review/
archive/protected flags in a separate overlay, search/filter, MD/JSON digest export), **Backups**
(read-only integrity verify: modern/legacy/CRC/tampered/missing — not a restore test), and
**Caches** (allowlisted preview → dry-run → explicit confirm; never memory, chats, cases,
uploads, backups, config or source). Real memory DBs are read through temp snapshots; flags
never edit memory.

![Memory & Data 2.0 — Data Steward overview with storage map, memory health counters and read-only warnings](assets/screenshots/v030-memory-steward.jpg)

*Data Steward: measured storage map over 21 areas, memory-health counters and warnings — flags are a separate overlay, cache cleanup only touches allowlisted caches, and memory is never auto-deleted.*

#### Ideas 2.0 & Coach 2.0

- **Ideas validation board** — a ranked, editable overlay over the read-only 46-idea catalog.
  Deterministic score `100 × (0.35·impact + 0.25·confidence + 0.20·strategic_fit + 0.10·(1−effort)
  + 0.10·(1−risk))` on normalized 1–5 inputs; status, assumptions, evidence (http(s) links only),
  next experiment, decision note; MD/JSON/CSV export with formula-injection guard. “A score is a
  structured opinion, not evidence.”
- **Coach study plan** — a new Studio Plan window: 7 tracks / 30 milestones linked to real
  Academy lesson IDs, plan snapshot (goal, weekly minutes, target date), milestone toggles,
  progress/next step, practice log, honest streak, MD/JSON export. Self-reported practice; not a
  course or certification.

| Ideas 2.0 — validation board | Coach 2.0 — study plan |
|---|---|
| ![Ideas validation board with ranked ideas, scores, assumptions and evidence](assets/screenshots/v030-ideas-board.jpg) | ![Coach 2.0 study plan with milestones, progress and practice log](assets/screenshots/v030-coach-plan.jpg) |
| **A board for deciding, not daydreaming.** Ranked scores with explicit assumptions, evidence and next experiments; the catalog stays read-only and your overlay is separate. | **A study plan that shows its work.** 7 tracks linked to Academy lessons, milestone check-offs, self-reported practice log and honest streaks — no AI grading, no certification claims. |

#### Performance Center & measured optimization

A real optimization pass you can inspect, plus a **Performance Center** window (topbar gauge,
Ctrl+K, or `#perf-open`) with browser/load, backend latency/compression/TTL cache, storage &
caches, notes, copy report and local history. Measured on this machine against the v0.30
pre-release baseline:

| Measure | Baseline | v0.30 | Change |
|---|---|---|---|
| Eager JS chunks | 34 | **4** (App, index, AnimeAvatar, vendor-icons) | **−88.2 %** |
| Eager JS raw | 1,674,883 B | **1,159,301 B** | **−30.8 %** |
| Eager JS wire (gzip) | 526,191 B | **347,374 B** | **−34.0 %** |
| Eager JS wire (brotli) | — | **320,323 B** | **−39.1 %** vs baseline gzip |
| Showcase first viewport | 8 posters (1.70 MB) + 8 videos | **2 posters (426 KB) + 2 videos** | **−75 %** first viewport |
| Hot read endpoints (wire) | identity | scan **−67 %**, report **−78 %**, forensics **−62 %**, detection overview **−68 %**, PWA index JS **−70 %** | backend gzip |
| TTL cache hits | — | scan **1.4–2.3 ms**, report **2.2–3.4 ms**, overview **5.1–5.4 ms**, voice catalog **1.9 ms** | short TTL, invalidated on mutations |

**Honest non-win:** boot-to-FAB did not materially improve (parse, avatar and backend readiness
dominate) and boot transfer is noisy — not claimed. Benchmarks are local wall-clock
measurements; caches are short-TTL and never cache user-state writes; no CDN or paid service.

![Performance Center showing measured before/after browser load and backend numbers](assets/screenshots/v030-perf-center.jpg)

*Performance Center: eager graph 34 → 4 chunks, −30.6 % raw / −38.9 % brotli wire on this run, live navigation timings and cache status.*

#### Academy 2.2, the 15-film reel & verification

- **Academy 2.2** — **30 lessons** (19 kept + 11 new for the v0.30 tools), **Tool Atlas 82**,
  **Glossary 78**, 31 shortcuts + 9 gestures, a 10-step guided tour, annotated real UI media and
  14 silent walkthrough videos.
- **15-film showcase** — 7 new v0.30 films (CAD Studio 2.0, PCB Studio 2.0, Make Studio 2.0,
  Voice Lab 2.0, Co-Play & Us 2.0, Performance Center, Memory & Data 2.0) + 8 v0.29 films, all
  captured from the real local apps with synthetic/demo data labelled. The full 15-film reel is
  shared with invited closed-beta testers; this public showcase carries the 32-second ad and the
  current captures.
- **Verification (current v0.31 tree)** — full backend suite: **3,020 passed, 7 expected guard
  failures, 4 skipped** in 376 s; v0.31 adds **87 new backend tests**; independent QA: qa-v4
  **224/224**, iPhone live **41/41**, PWA/SW v9 **9/9**, Android v15 **57/57**, APK audits
  **29/29**; v0.30 UI smokes incl. CAD/Make 110/110, Voice Lab 104/104, Memory/Data 64/64,
  Co-Play/Us 79/79, Ideas/Coach 91/91, Academy 180/180, Perf 52/52, Gallery 23/23. The 7 failures
  are the 7 expected guard tests, not product failures — **0 non-guard failures**.
- **Honest limits** — heuristics are not FEA or certification; estimates are not quotes;
  KiCad/PrusaSlicer are real only when installed and run; Voice Lab ratings are subjective,
  WER depends on Whisper and was verified on English; Ideas scores are local heuristics;
  practice is self-reported; recaps/Us Book are template compilations; storage totals may be
  budgeted; boot-to-FAB was not improved.

---

## Showcase now, invites later

E.Y.L.O.N is in **private closed beta** — the Windows desktop app, iPhone PWA v4.0.1 and Android
v0.15.0 are shared only with invited testers. There are **no public downloads or install links** here.

| What | Where | Notes |
|---|---|---|
| **32-second ad** | [assets/eylon-ad.mp4](assets/eylon-ad.mp4) | Latest cut; poster and preview GIF above. |
| **Showcase site / theme lab** | <https://godwinkat.github.io/eylon-showcase/> | Screenshots, HUD themes, feature tour, ad and waitlist. |
| **Founder waitlist** | <https://godwinkat.github.io/eylon-showcase/#join> | Invites and release updates for PC, iPhone PWA and Android. Free, no payment, no spam. |
| **Screenshots** | [`assets/screenshots/`](assets/screenshots/) | Real UI captures for v0.30 desktop and v0.31 phones. |

The captures in this README come from the PC HUD, local backend and private-beta phone builds.
To request an invite and release updates, [join the founder waitlist](https://godwinkat.github.io/eylon-showcase/#join).

---

## Also in the cockpit

### Bring your own key, guided

Online AI is optional and yours. **Keys → Get online AI** walks through choosing a provider —
**DeepSeek** (best value; Flash from $0.15/$0.60 per 1M tokens off-peak, 1M context, tools and
vision), **Gemini** (free tier to start), **OpenRouter** (one key, many models), **OpenAI**
(flagship GPT models) or **Local GPU** (no key, no bill) — then direct links to the provider's
own sign-up, top-up and API-key pages, a pricing snapshot, pasting the key (saved only to this
PC's `.env`, never returned to the UI), a real test (model list + balance where exposed), model
selection and a test message. E.Y.L.O.N takes no cut and never sees the card or the key. Prices
checked 14 Dec 2026 — providers change them.

### 3D printing, end to end

- **Make / Print Studio 2.0** — terrain presets, preview render, plate composer, real slicer
  estimate when PrusaSlicer runs, preflight, G-code safety review, auto-pack and job history.
- **Plate composer** — packs several parts on one bed, rotates parts that only fit sideways,
  reports anything left over, and passes the plate to the slicer.
- **Blender headless** — terrain generation (hills, mountains, dunes, canyon, islands), model
  renders and a guarded script runner, all offline on the local GPU.
- **Make-and-print** — one sentence becomes a generated mesh, a preview, a composed plate and a
  print estimate. Failed stages report themselves; a failed slice keeps the plate. E.Y.L.O.N
  never starts a print.

### Autonomy, with a budget and an undo

A night shift may climb one rung per run: observe, suggest, or prepare a reversible artifact (a
plan or a terrain study). It is capped by a daily budget and a per-goal cooldown, reports in the
morning brief, and every prepared action carries an undo id. There is no setting that lets it
act irreversibly, message people, or change config on its own.

### Privacy and security, enforced

- The local API binds to **loopback only** unless phone access is explicitly enabled.
- Model traffic is checked against a fixed **destination allowlist** before a request is built.
- Sensitive stores are **DPAPI-encrypted** at rest; screenshots and logs have a retention sweep.
- A launch PIN, an audit trail, and a release checker that refuses a package still carrying
  private configuration or data.
- Phone pairing uses your own connection; phone features require the PC to be paired and awake;
  edges are opt-in; the Gemini browser agent is not exposed to phones.
- **No offensive tooling**: Blue-Team work is detection-only, market tools are paper-only, and
  nothing auto-trades, auto-prints, auto-orders or auto-uploads.
- No API keys, `.env` files, personal profiles or app data are published in this repository.

### A voice that performs — and is measured

Local Kokoro speech with expression-aware pacing, word-boundary breaths, close-mic delivery for
optional modes, loudness normalisation and per-persona expressiveness. **Voice Lab 2.0** adds
blind auditions, local Whisper clarity metrics, profiles, a lexicon and a leaderboard; **v0.31**
streams the PC's real voice pipeline to iPhone and Android with per-voice previews and a native
offline fallback. No cloud TTS by default; Edge Cantonese is the only online voice and is
explicit, labelled and opt-in.

---

## What it is

Most AI apps are a chat box that sends your work to someone else's cloud.

E.Y.L.O.N is a desktop cockpit for people who actually use their machine — with a phone that
extends it:

- **Local-first chat** — run local models with Ollama, or bring your own cloud API keys. A
  guided setup (**Keys → Get online AI**) walks through buying provider credit, creating a key,
  testing it and switching; nothing is uploaded unless you configure and use that provider.
- **Offline knowledge that answers** — ask installed Wikipedia/Wikivoyage/medical archives and
  get an answer with **numbered sources**.
- **Trip & study modes** — build a cited Wikivoyage itinerary, or turn reference material into
  study cards.
- **Phone companion, upgraded** — iPhone PWA v4 and Android v0.15 stream PC-quality voices,
  search + safely read the web, run curated PC tools, and approve sensitive desktop actions.
- **A real cockpit** — command bar, CAD/PCB/Make review, Voice Lab, Co-Play & Us, a local data
  steward, security and privacy tools, camera/motion, smart home, automation, world briefs, a
  3D map.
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

*Earlier cockpit captures (v0.29): the daily workflows that sit alongside the v0.30 review tools.
The product-tour GIF above is a static tour built from real screenshots of an earlier build; the
v0.30/v0.31 captures in “What's new” are current.*

## Theme gallery

The HUD is not one fixed look. Switch between tactical amber, frosted glass, a light control
room, pink pixel-glass and a green terminal without changing how the app works. Aero, Cyber-Doll
and Pixel OS live in Settings too — every theme is available to every profile, independent of
companion mode.

| Obsidian | Aurora | Daylight |
|---|---|---|
| ![Obsidian theme](assets/screenshots/theme-obsidian.png) | ![Aurora theme](assets/screenshots/theme-aurora.png) | ![Daylight theme](assets/screenshots/theme-daylight.png) |

| Sakura | CRT | Cyber-Doll |
|---|---|---|
| ![Sakura theme](assets/screenshots/theme-sakura.png) | ![CRT theme](assets/screenshots/theme-crt.png) | ![Cyber-Doll theme](assets/screenshots/theme-cyberdoll.png) |

*Click the theme cards on the site to recolor it live; all 13 styles are in Settings for every profile.*

![HUD theme showcase](assets/theme-lab.gif)

**Theme tour:** watch the HUD themes in [interface-themes.mp4](assets/interface-themes.mp4) and [theme-demo.mp4](assets/theme-demo.mp4). The live theme switcher is on the [theme lab](https://godwinkat.github.io/eylon-showcase/); the new [32-second ad](assets/eylon-ad.mp4) is a fast product story spanning PC + phone.

## A 3D world, not a flat map

Drag the globe, zoom into a city, switch layers, then drop to satellite ground view with 3D
buildings and routes.

| Global 3D telemetry | Satellite ground view |
|---|---|
| ![3D globe with flights and day/night](assets/screenshots/map-3d-daynight.png) | ![Satellite ground view with 3D buildings](assets/screenshots/map-3d-satellite.png) |

*Map imagery © Esri, Maxar, Earthstar Geographics; labels © CARTO / OpenStreetMap contributors. Layers shown from the current beta.*

## More from the cockpit

| Satellite ground view | One offline library |
|---|---|
| ![Satellite ground view over Hong Kong](assets/screenshots/live-satellite-ground.png) | ![Offline library with ask, trip and study](assets/screenshots/live-offline-library.png) |

The ground view is the same map stack from orbit to street level, with 3D buildings and nearby
places. The offline library is the whole local knowledge workflow: catalogue, ask with
citations, plan a trip, study cards.

## What makes it different

### Local-first, not cloud-first
Chats, memory, projects, archives and activity logs live on your disk. Phone pairing uses your
own connection. Cloud AI is optional and uses your own keys.

### Answers you can check
The offline library does not just search: it answers from installed archives and cites the
article. If the installed archive cannot support an answer, it says so instead of guessing.
Review tools follow the same rule: heuristics are labelled, real slicer/KiCad runs are marked,
and estimates are never shown as measurements.

### Your phone can approve — and now do more
When the desktop asks permission for a sensitive action, the paired phone shows the tool call
and lets you approve or deny. v0.31 adds PC-quality voice, a safe web reader, curated PC tools
and streaming chat — still local-first, still honest about what needs the PC awake.

### Built for inspection
A profile consent surface (“what Eylon knows about you”), a local activity log, a Data Steward
for storage/memory health, and clear privacy controls. You can see, edit or forget what it
remembers.

## What it is not (yet)

- **Not open source.** This repo is a showcase; the app source is private.
- **Not a cloud service.** There is no account, no subscription and no hosted data store.
- **Not on sale.** The commercial edition is not available; the build and legal paperwork are
  still being cleaned up. The app builds are in private closed beta — not sold and not publicly
  downloadable.
- **Not finished.** The Windows desktop build is still in private beta; some advanced
  integrations are being rebuilt. Features shown may change before the commercial release.
- **Not a fab, broker or print service.** CAD/PCB/Make tools review locally and never order,
  upload, print or certify; market tools are paper-only; Blue-Team is detection-only.
- **No physical-phone QA yet.** v0.31 phone QA is browser/Playwright plus desktop phone
  viewports; real-device testing is pending. **Windows first**; the phone companion is a PWA and
  a signed Android beta shared privately with testers.

## Privacy

- Local-first by default.
- Bring your own API keys; no keys are included in this repository or in backups.
- No ads, no data broker, no vendor cloud account required to start.
- Local data controls: profile memory, activity log, reset/purge, Data Steward read-only
  inspection.
- Phone features call the paired PC; tokens stay in headers, never in URLs/logs/backups; Edge
  neural voice is the only online TTS and only when explicitly selected.

## Current status

| Area | State |
|---|---|
| PC desktop HUD (v0.30 + v0.31 phone API) | **private closed beta** — invite only, no public downloads |
| iPhone PWA | v4.0.1 in **private closed beta** — invite only; captures public in this showcase |
| Android app | v0.15.0 in **private closed beta** — invite only; captures public in this showcase |
| 15-film demo reel | shared with invited testers; 32-second ad public in this repo |
| Showcase site / theme lab | **live** at [godwinkat.github.io/eylon-showcase](https://godwinkat.github.io/eylon-showcase/) |
| Local chat / Ollama / BYO keys | working |
| Offline wiki Q&A + citations | working |
| Trip / study modes | working |
| CAD / PCB / Make review 2.0 | working in v0.30 |
| Voice Lab 2.0 + PC-to-phone voice streaming | working in v0.30 / v0.31 |
| Co-Play & Us 2.0 | working in v0.30 |
| Memory & Data Steward / Ideas board / Coach plan | working in v0.30 |
| Performance Center + measured optimization | working in v0.30 |
| Academy 2.2 (30 lessons) + showcase | working in v0.30 |
| Backend suite | 3,020 passing / 7 expected guard tests / 4 skipped |
| Commercial edition | in progress |
| Public app download | **none — closed beta, invite only** |

## Get updates + invites

The app builds are not publicly downloadable. The founder waitlist is for **closed-beta invites
(PC, iPhone PWA, Android) and release updates**: free to join, no payment, no spam, leave anytime.

**[Join the founder waitlist →](https://godwinkat.github.io/eylon-showcase/#join)**

1. Explore the [public showcase](https://godwinkat.github.io/eylon-showcase/) — ad, screenshots and feature notes.
2. Join the waitlist for invites and release updates.
3. Tell me what is missing — [Discussions](https://github.com/GodwinKat/eylon-showcase/discussions).

Product invitations are separate from any optional support.

## Support the build (optional)

Donation links are not live yet. When they are, support will be voluntary and **will not buy
the product, a licence, early access or the current build**. Nothing on this page is a paid
offer.

## Security

- No API keys, `.env` files, personal profiles, chat history or app data are published here.
- Please do not open a public issue for a security report; use GitHub's **Security → Report a
  vulnerability** (private advisory).
- The screenshots are real UI captures from the QA runs; fixtures, demo records and test
  phrases are synthetic/demo data, and no real memories, chats, Us records, cases, backups, keys
  or tokens appear. The Android APK is a signed beta shared privately; the signing key and keystore
  are not in this repository.
- App source and binaries remain proprietary; this repository contains only showcase text, images
  and videos — no app builds, installers, APKs or PWA packages are published here.

## Repository contents

```text
README.md               this page
SECURITY.md             how to report vulnerabilities
LICENSE                 showcase content licence
PUBLISHING.md           how to publish this repo safely
assets/demo.gif         earlier product tour
assets/eylon-ad.mp4     new 32-second ad (v0.31 cut; poster + preview GIF; original synth score)
assets/social-preview.png
assets/voices/          rendered GPT-SoVITS voice samples: CARETAKER, VELVET, YANDERE, TSUNDERE
assets/screenshots/     real app captures: v0.30 desktop, v0.31 phones, themes, maps, cockpit
                        (no app binaries: no APK, installer, ZIP or PWA bundle is published here)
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

- Explore the [public showcase](https://godwinkat.github.io/eylon-showcase/) — 32-second ad, screenshots and feature notes.
- [Founder waitlist](https://godwinkat.github.io/eylon-showcase/#join) for closed-beta invites and release updates.
- Use **Discussions** for product questions or feedback.
- Security reports: GitHub **Security → Report a vulnerability** only.
