# Sofi Health: secondary craft calibration (motion director)

**This is a craft calibration, not a template.** Sofi sells a wellness device in lowercase English display type with a full-screen, scroll-hijacked story. EduYoung is a Korean advisory service whose main job is a consultation and a saved plan. Nothing here (layout, letterbox, word-cycling intro, product photography, copy, colours) is to be copied into an EduYoung study. We use it to calibrate four qualities: **focal point, scale, pacing and scene continuity.**

- Site: https://www.sofihealth.com/ · captured **LIVE** 2026-12-10 by the motion director.
- Method: headed Chromium (Playwright) on the local GPU, 1440×900. Headless Chromium hung on `page.screenshot`, and a SwiftShader run crashed about 4 s in (the page runs two WebGL canvases). The clips use CDP `Page.startScreencast`. Every frame carries its own wall-clock timestamp, and the frames were re-timed from those timestamps (1,067 frames over 19.2 s, mean 55.6 fps). Playwright `recordVideo` dropped frames on this page (about 14 s of footage for about 20 s of wall time), so it was **not** used for timing. Scripts: `R/tools/sofi-bench.js` (stills), `R/tools/sofi-screencast.js` (clips). Log: `capture-log.json`. Provenance: `captures.json`.
- Timings below were frame-counted from the re-timed frames (luminance and letterbox-row analysis of every frame) unless marked otherwise. t = 0 is the first screencast frame, just before navigation started. No cookie choice was made. The banner was left untouched and stays visible in the captures.

## Evidence (all LIVE)

| File | What it shows |
|---|---|
| `ref-sofi-opening.mp4` (+ `.jpg`) | 0–15 s of the opening with no input, **RECORDED · LIVE** |
| `ref-sofi-first-scroll.mp4` (+ `.jpg`) | One 900 px wheel gesture from the settled hero. Input starts 1.5 s into the clip. **RECORDED · LIVE** |
| `ref-sofi-d-open-02s/04s/06s/09s/12s.png` | Opening stills, no input (stills cannot establish timing; see the clip) |
| `ref-sofi-d-first-viewport.png` | First stable desktop viewport, ~16 s, no input |
| `ref-sofi-d-scroll-mid.png` | 0.4 s after the wheel gesture: the scene has already changed |
| `ref-sofi-d-one-scroll.png` | Settled state ~3 s after the gesture |
| `ref-sofi-m-first-viewport.png` | Mobile, ~16 s, Chromium device emulation (390×844, touch) |
| `ref-sofi-d-reduced-motion-03s.png`, `-16s.png` | `prefers-reduced-motion: reduce` |
| `ref-sofi-d-open-1500ms-swiftshader-run.png` | Discarded first run (SwiftShader). Kept only as a record of the crash |

## Motion breakdown (motion vocabulary)

### Opening (trigger: load)
- **0–1.7 s:** blank white page. **1.7–2.7 s:** full black frame.
- **Anchor:** a black letterbox frames the whole sequence. **Travel:** the letterbox bars retract continuously from **2.74 s to 9.10 s (observed ~6.4 s)**. The visible band grows from about 9% to 100% of the viewport height. The bars slow towards the end: 74→50 dark rows of 90 took 1.3 s, 50→20 took 2.2 s and 20→0 took 2.85 s, which reads as **ease-out**.
- **Sequence inside the band:** three single words arrive one at a time from a line mask: "discover" → "what" → "works". A small index numeral (001/002/003) and "©2026" sit beside each word. Each word holds and then exits upwards before the next arrives. The per-word cycle is roughly 1.5–2 s. That figure comes from a 2 fps contact sheet, so it is good to about ±0.5 s.
- **~9.1 s:** header and footer rail appear. **~9.5–10 s:** the headline "powered by sofi" reveals line by line from a mask. **11.1–12.7 s:** the hand-and-device photograph fades in (frame mean luminance falls steadily over ~1.6 s).
- **End state:** stable hero at **~12.7 s**. After that the page is fully still. The longest gap between screencast frames is 3.25 s, which means nothing repainted at all while it rested.
- **Interruption:** in a discarded first run, a wheel gesture at ~6.4 s did **not** shorten the opening. That run is not used for timing because its video dropped frames. **Reversal:** not tested.
- **Reduced motion:** the opening **still plays**. The 3 s still under `reduce` shows the letterbox and a word mid-reveal.

### First scroll (trigger: wheel, 9 × 100 px over 0.8 s)
- Input ran from 16.05 to 16.85 s. A black panel rose from the bottom edge and covered the hero from **16.20 to 16.97 s (observed ~0.8 s)**. The panel started within ~0.15 s of the first wheel event and settled ~0.1 s after the last. That fits scroll-linked travel with smoothing. Reversal (scrolling back) was not tested, so this is not confirmed.
- **New scene:** on black, a large dark-grey capsule (an abstracted echo of the device's shape) sits centred as the **anchor**. In front of it is a three-line statement at roughly 70 px. Its words **fill from grey to white as you scroll**, like a reading-progress scrub. The fill carried on for ~0.6 s after input stopped, then halted mid-word ("use w|ith"). The footer progress readout moved from "0%" to "5%".
- The page's document height equals the viewport (900 px). Scrolling is taken over by the page's own wheel handling, not native scroll. Keyboard and assistive-technology scrolling were **not tested**.

### Mobile (Chromium device emulation, 390×844, touch)
At ~16 s the photograph is still fading in and the headline is not in the first viewport. The cookie banner covers the lower third. The desktop composition does not carry over to mobile in this capture.

## Calibration for EduYoung, in motion vocabulary

| Quality | What Sofi does (evidence) | What EduYoung should take | What EduYoung must not take |
|---|---|---|---|
| **Focal point** | One focal object per scene: one word, then one headline plus one hand-held device. Everything else is ~13 px rail text (`ref-sofi-d-first-viewport.png`). | One focal object per view. The homepage hero has one Korean promise line and one action. In the workspace, the student's plan is the focal object and Yumi's conversation supports it. | A product shot as the hero. EduYoung's "product" is advice, so the focal object is the student's question or plan, never a decorative object. |
| **Scale** | Measured from screenshot pixels on a 1440 px viewport, the display type has an x-height of about 120 px and an ascender height of about 160 px, against ~13 px rail text. That contrast is above 10:1, so hierarchy is obvious at a glance. | Confident scale contrast **on the marketing hero only**: a large Noto Serif KR line over small, quiet support text. The workspace keeps the study scale (16 px body). | Lowercase Latin display tricks. A per-word fill applied to Hangul would split 어절 mid-reading. |
| **Pacing** | ~12.7 s before the first readable hero. The opening cannot be skipped and ignores reduced motion. After settling, the page is completely still. | **Stillness after settle.** Once a view is readable, nothing loops or drifts. Motion happens only in answer to input. | Any intro, preloader, word cycle or logo sequence before content. EduYoung content must be readable in its first paint, and the corporate logo is never a loader (see `../MOTION.md` §8). |
| **Scene continuity** | One device (the letterbox aperture) carries the whole opening. At the scroll, the device's silhouette returns as the capsule anchor of the next scene, so the scenes share a shape. | Continuity through **one persistent object**. The student's plan card should be the same object on the homepage, in the workspace and on the saved itinerary, and it should travel instead of being rebuilt (`../MOTION.md` §3 "the plan is the anchor"). | Decorative full-screen wipes and scroll-jacking. EduYoung needs native scroll, keyboard and a list alternative for every spatial move. |

**Verdict.** Sofi earns its quality through restraint between moves: one subject, one scale jump, total stillness at rest, and a shape that carries from scene to scene. Its weak points for our purpose are just as clear: a long unskippable intro that ignores reduced motion, scroll hijacking, and a mobile first viewport without its headline. For EduYoung, the transferable lesson is **"one focal object, held still, carried between views."** The technique itself does not transfer.
