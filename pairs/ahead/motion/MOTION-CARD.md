# Ahead: motion evidence card

All clips are muted H.264 with jpg posters, in this folder. Recorded in headless Chromium (Playwright `recordVideo`). The reference rendered through SwiftShader software WebGL, so its on-screen pace in our clips is slower than on a GPU. **No reference durations are claimed: not measured.**

## 1. Reference behaviour (Tracing Art) · RECORDED · LIVE

- `ref-opening.mp4` (10 s, real time). **Trigger:** load. **Sequence:** the Getty wordmark sits alone at centre → it rises to the header → "Tracing" and "Art" fade in and an S-ribbon of artworks draws between them → the ribbon scatters into floating artworks around the headline. **End state:** a centred serif sentence among scattered artworks, plus a "Scroll down" pill. **Reduced motion:** at 7 s the page still showed only the wordmark (`captures/ref/ref-d-reduced-open.png`). Observed live, headless.
- `ref-anchor-scrub-3x.mp4` (36 s of scroll **played at 3× speed**). **Trigger:** wheel scroll. **Focal object / anchor:** Kalf's *Still Life with a Chinese Porcelain Jar*, fixed at centre. **Travel:** the year marker moves along a bottom line (1669 → 1700 → 1864 → 1936 → 1940 → 1944), one serif sentence swaps per step, and context artworks drift past at different depths. **End state:** a scale jump: the painting fills the viewport and the camera moves into its details. **Interruption:** scrolling back reverses it. Mid-scroll pause is coherent: the outgoing sentence fades, the painting stays (`captures/ref/ref-d-midscroll.png`).

**reference-to-motion breakdown (the Kalf sequence):**
- **Pace:** one sentence per scroll step, each held for as long as the reader keeps the wheel still.
- **Change:** the text crossfades in place; the object never moves; the year marker travels.
- **Type:** one large serif sentence plus tiny sans captions; a big serif name appears only when a person is the subject.
- **Colour and light:** white ground, the artwork's own colour, then dark when the camera enters the painting.
- **The one idea:** *the subject stays, time moves around it.*
- **Look (EduYoung):** white, charcoal #242425, teal #2DB8BC only on the ask button, Noto Serif KR / Noto Sans KR, B&W photography. Everything moves ease-out with no bounce.

## 2. Current prototype behaviour (Ahead) · RECORDED · LIVE

| Clip | Trigger · sequence · end state | What really animates (verified in `sites/ahead/js/ahead.js`) |
|---|---|---|
| `proto-opening.mp4` | Load: no motion; a static "12 ──── ?" span. | Nothing. CLS 0.124 on desktop from the band growing ~0.55 s after load (A11Y-PERF). |
| `proto-first-move.mp4` | Send: an **instant swap** from home to workspace at 오늘, then the playhead **walks 12 → 07** on its own. In about a second (5 fps sampling, not frame-counted) the stage flips 01 서류 준비 → 02 입학 지원 (photo) → 05 학생비자 신청 → 07, with the season tint fading behind. | GSAP `walkTo`: duration min(1.5, 0.12×Δ+0.45) s = 1.29 s for 7 months, `power2.inOut`; `setFocus` on each month passed; numeral `fromTo` yPercent ±28, opacity 0.2→1, 0.34 s `power3.out`; stage `background-color` 600 ms; photo opacity 0.5 s. |
| `proto-empty-scrub.mp4` | Drag on the empty home ruler: the numeral changes and "아직 비어 있는 달이에요…" repeats; a fast fling lands on 08; arrow keys step; Home returns to 오늘. | Drag 1:1; release projects `v×140 px` when \|v\| ≥ 0.11 px/ms, then a 0.3 s `power3.out` snap tween. Keyboard steps are instant. |
| `proto-scrub-rapid-keyboard.mp4` | Rapid back-and-forth drag: the title, photo and tint strobe; it ends consistent. Keyboard ×4, then Home. | As above. No visible "오늘로" control; only the 오늘 tick and Home. |
| `proto-midscrub-edit.mp4` | City changed while dragging: the month holds at 08 and the city applies; two start edits 200 ms apart, the last one wins. | `renderAll({keepFocus})`; the goal select flashes for 1.2 s. |

**Decisions**

| Sequence | Decision | Why |
|---|---|---|
| Home → workspace instant swap | **change** | Nothing carries over. The student loses where they were. Keep the week card in place and let the conditions appear above it (`find-animation-opportunities`: preventing a jarring change). |
| First walk 12 → 07 with stage strobe | **change** | Purpose is spatial (where the start month sits) and fine once, but intermediate months must not render. Travel 400 ms, swap content once on arrival (`choreograph`: adapt timing to what changed). |
| Numeral slide on ±1 drag | **remove** | The numeral stops being the focal object, and the slide only decorates a number (MOTION §7.1). |
| Snap tween + flick projection | **keep, change release** | Keep 1:1 tracking and projection. Seed the release with velocity, and skip momentum when the drag reversed (A11Y-PERF #5; `gestures`, `apple-design` §5–6). Under reduced motion keep 1:1 tracking (A11Y-PERF #7). |
| Season tint 600 ms | **remove** | Pastel off-brand colour. The season becomes a text line on the card ("브리즈번은 겨울"). |
| Photo opacity fade 0.5 s | **change** | Becomes the context-photo emphasis: 160 ms opacity, no travel. |
| Empty-state scrub over 12 empty months | **remove** | The first demo moment: replace it with a labelled example week. |
| Rail on mobile | **change** | Grabs scroll gestures (A11Y-PERF #1). Replace it with a tappable month strip. |

## 3. Proposed treatment · PROPOSED

`../studies/study-motion.html` (Play / Pause / Replay / reduced-motion toggle, keyboard-operable; recorded to `study-motion.mp4`, poster `study-motion.jpg`; frames `../studies/study-motion-frame-*.png`).

Spec (`motion-brief-writer` format, `animate` order):
- **Purpose:** show how the student's week changes as time moves while the week stays in one place (spatial consistency + state indication).
- **Trigger:** ask (click/Enter), drag or step the playhead, change a condition.
- **Start state:** a 여정표 예시 week (7월, 브리즈번 도착 첫 주) anchored at centre. The composer holds the student's question.
- **Sequence:**
  1. 0.8 s: 물어보기 press, scale 0.97, 160 ms ease-out.
  2. 1.0 s: the tag changes to 나의 계획 and the week swaps to 12월 · 서울 (160 ms opacity dip). The condition chips rise 8 px into place (280 ms, `cubic-bezier(0.2,0,0,1)`) and keep A$35,000, both cities, "영어 시험 전" and "개강 확인 중".
  3. 2.2–2.6 s: the playhead travels 오늘 → 7월 once, 400 ms, `cubic-bezier(0.77,0,0.175,1)`. The week swaps once on arrival, and the 7월 photo takes emphasis.
  4. 4.0–5.2 s: a drag back to 5월. The playhead tracks the pointer linearly, and the week swaps at each month crossed (direct manipulation).
  5. 6.4 s: 골드코스트 is chosen. **The month stays at 5월.** Only the affected row changes, with a neutral tint (900 ms fade), "다시 계산됨" and "이전: 브리즈번", which persist.
- **End state:** 5월 week, Gold Coast row marked, everything readable.
- **Interruption:** the drag cancels the travel tween, starting from the current position. A condition change never moves the playhead.
- **Reversal:** dragging back mirrors the path. Home returns to 오늘 instantly.
- **Exit:** none. No view leaves.
- **Reduced motion:** the playhead jumps, swaps are instant, there is no press scale, the tint is static with the label, and drag tracking stays 1:1 but snaps on release (frame `study-motion-frame-reduced-6.6s.png`).
- **Mobile equivalent:** a horizontal month strip of 48 px tap targets (`study-mobile-opening.png`). A tap swaps the week instantly. No edge rail, no scroll capture.

## 4. Customer benefit

The visitor watches **their own week** change from 서울 겨울 to 출국 to 브리즈번 첫 주. That answers "what will my life look like, and what do I do now?" No number spins and no screen strobes. Changing the city keeps their place in time and shows exactly what changed.

## 5. Reduced motion / mobile

Covered in §3. The current site's reduced-motion handling (GSAP bypassed, 0 running animations) is correct and is kept, except the stepped drag (A11Y-PERF #7).

## 6. Evidence status

| Claim | Status |
|---|---|
| Reference sequence order and anchor | recorded (LIVE) |
| Reference durations | not measured |
| Ahead GSAP calls, durations and eases | inferred from source (`js/ahead.js:646–833`), consistent with recordings |
| Ahead walk "about a second", stage strobe | recorded (5 fps sampling, not frame-counted) |
| Rail scroll capture, reversal overshoot, Back leaves site, CLS 0.124 | measured (A11Y-PERF) |
| E6 false error | measured by the lead (SPOTCHECK) |
| Proposed timings | proposed (within `R/cross/MOTION.md` §4 ranges) |
