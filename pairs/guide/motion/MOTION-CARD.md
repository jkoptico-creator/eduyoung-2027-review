# Guide motion evidence card (2026-12-10)

Clips are H.264, muted and short. They were recorded with headless Chromium (Playwright `recordVideo`) at 1440×900, or 390×844 Chromium device emulation (touch). The reference was recorded with a desktop Chrome user agent, because lithuania.travel blocks the "HeadlessChrome" UA. Durations below were read from frames sampled at 1–2 fps. They are **not frame-counted**, so they appear as "~" ranges or "not measured".

## 1. Reference behaviour (Lithuania Travel), RECORDED · LIVE
| Clip | Trigger | Focal object / anchor | Travel and sequence | Duration | End state | Reduced motion |
|---|---|---|---|---|---|---|
| `ref-opening.mp4` | load (after cookie Deny, reload) | brand splash → winter photograph / header card | Splash of layered lilac/green rounded panels with the logo (~1 s) → the photo panel slides in from the lower right and the header card drops → the white card extends and the headline appears. Hero is a **still photo** (no `<video>`) | stable by ~3 s (2 fps sampling) | headline card over a full-bleed photo | `ref-d-rm-open.png`: content present, 1 animation left running (not identified) |
| `ref-scroll-hero-to-cards.mp4` | wheel scroll | photo cards | native scroll; cards in a horizontal rail with yellow label plates | not measured | `ref-d-02-below.png` | — |
| `ref-region-map-hover.mp4` | hover | region shape on the 5-region map | each region fills with a photograph masked to its outline, plus a label badge; reverses on pointer exit | per region < 1 s (not measured) | map with labels | still map with "+" markers (`ref-d-rm-regions.png`) |
| `ref-search.mp4` | click Search → type → Enter | search page | page navigation to a filter page (City / Region / Season + "Search with AI"), then an image grid "Objects 11" | not measured | results grid (`ref-d-07c-search-results.png`) | — |
| `ref-mobile-opening.mp4` | load, mobile | same order as desktop | splash → photo → headline card | not measured | `ref-m-01-open.png` | — |

**Scene breakdown (reference-to-motion):**
- Pace: one beat per second for three beats, then rest.
- Change: layered panels give way to the photo panel.
- Type: a light grotesk headline arrives after the image.
- Colour: lilac/forest green/white with the photo in full colour.
- **One idea: the place arrives first, then the words.**

## 2. Current prototype behaviour (Guide), RECORDED · LIVE
| Clip | What happens | Decision |
|---|---|---|
| `proto-opening.mp4` | Load: no motion (`getAnimations()` = 0, no video). Static green and blue panels | **change**: keep it static, but recover the place-first hierarchy with a still photo (study) |
| `proto-search-to-answer.mp4` | Enter → **hard cut** to search.html. For a moment (≤0.3 s observed) the AI box is empty, the search field is empty and a generic Melbourne-first guide list shows. Then the answer fills in, already marked "데모 · 실제 AI가 아닌 예시 응답" | **change**: one shared-element move from the home panel to the query bar, no empty interim state, an honest status line only if the wait passes the threshold |
| `proto-answer-to-plan.mp4` | Chip "브리즈번" → the answer re-renders in place (the Gold Coast chip disappears) → "내 여정" link → **hard cut** to journey.html | **change**: keep both cities. Plan view enters in the navigation direction, with the condition summary as the anchor |
| `proto-edit-recalc.mp4` | Select edits recalculate at once. The changed section gets a yellow `#FCE7A1` flash and a "바뀐 점 … 이전 조건으로 되돌리기" notice. Three edits within ~50 ms end in the correct state | **keep** the instant swap, the undo and the notice. **Change** the yellow flash to the family neutral tint + "다시 계산됨" label (MOTION.md §7) |
| `proto-handover-consent.mp4` | Ticking items fills the live preview "상담사가 보게 될 내용". Demo send → "보낼 준비가 끝났어요" | **keep** the per-item consent and live preview; reword the demo copy (COPY-AUDIT) |
| `proto-mobile-search-to-plan.mp4` | Same flow on mobile. No sheet hides the answer | keep |

## 3. Proposed treatment, PROPOSED
- **Spec:** `studies/STUDY-NOTES.md` §5.
- **Study:** `studies/study-motion.html` (Play/Pause/Replay + reduced-motion toggle outside the frame).
- **Recording:** `motion/study-motion.mp4`, poster `study-motion.jpg`.
- **Sequence:** press → shared-element move of the question (360 ms) → status line → answer appears whole with two cities side by side and "반영됨" marks → choice chip writes "학비+생활비" into the anchored summary → view change to "나의 … 계획" → save with a persistent timestamp. Tokens come from `R/cross/MOTION.md` §4 (`--ey-ease-out`, `--ey-ease-move`, 160/280 ms).

| Sequence | Decision | Why |
|---|---|---|
| Opening (home load) | keep static, change hierarchy | Lithuania's hero is a still too. Its signature is composition, not motion. MOTION.md §13.4 forbids intro gates |
| Home → answer | introduce (shared element) | The hard cut plus empty interim state reads as a reload. The move shows "your question became this page" |
| Answer → plan | change (view change, anchored summary) | Today it is a hard cut to a different page that drops the second city |
| Plan recalculation flash | change (yellow → neutral mark + label) | Off-palette, and it fades its meaning away. The label must persist |
| Hero loop (`hero_bg_2.mp4`) | remove / do not introduce | Seam 11.34 (loop-cover measure), location unverifiable, competes with the search |
| Korean headline word reveal | do not introduce | ~1.29 s for 8 어절. Exceeds MOTION.md §10 |

## 4. Customer benefit
The student watches the question become a page and then a plan without losing either city or the budget. The parent's plan names what changed ("변경함") and what is still to be confirmed. The adviser button never moves.

## 5. Reduced-motion and mobile equivalent
- **Reduced:** transforms are removed, durations are capped at 150 ms (opacity), and change tints are static until the next interaction. The same states occur in the same order (`work/fr/sm-rm-*.png`).
- **Mobile:** the query bar docks under the header, the summary collapses to one line, and the cities become two named tabs. There is no drag dependency.

## 6. Evidence status per claim
| Claim | Status |
|---|---|
| Reference hero is a still image; opening is splash → photo → headline | recorded (LIVE) + inferred from source (no `<video>` in DOM) |
| Reference seasonal block rotates Spring/Summer/Winter | observed: HISTORICAL web.archive.org 2026-03-10, 2026-07-18, 2026-11-30 + LIVE 2026-12-10 |
| Reference map hover reveals a photo inside the region | recorded (LIVE) |
| Reference durations | not measured (2 fps sampling only) |
| Prototype has no load motion | measured (`document.getAnimations().length` = 0) |
| Prototype empty interim state on search | recorded (LIVE), screenshot at 0.3 s |
| Prototype motion tokens 140/220 ms, yellow flash | inferred from source / MOTION.md §16 |
| Loop seam of `hero_bg_2.mp4` = 11.34 | measured (first vs last frame, grey mean absolute difference, full resolution) |
| Proposed timings | proposed |
