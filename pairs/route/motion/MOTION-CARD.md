# MOTION-CARD · route vs Chargetrip (KINHIVE separate)

Evidence labels: **RECORDED · LIVE** (Playwright recordVideo today, H.264), **observed live**, **frame-counted** (counted from the recording at the stated fps), **inferred from source** (read in `P/10_concepts-2027/sites/route/js/route.js`, read-only), **PROPOSED**.

## 1. Reference behaviour (Chargetrip)

| Clip | What it shows | Evidence |
|---|---|---|
| `ref-ct-opening.mp4` | Homepage opening | RECORDED · LIVE |
| `ref-ct-hero-to-planner.mp4` | Scroll from the hero into the Route Planner field | RECORDED · LIVE |
| `ref-go-plan.mp4` | Planner: Calculate route → "Calculating route" → result | RECORDED · LIVE (captured earlier today) |
| `ref-go-recalc.mp4` | Planner: close result → change battery 80→50 → Calculate route → new result | RECORDED · LIVE |

**Opening (load).** Focal object: the serif headline, then the hand holding a CCS plug. Anchor: the dark rounded panel and headline. Sequence: panel → headline fades in → sub-copy and the two CTAs → the white "Operation" chart card rises from below, a second card from bottom right → orange streaks sweep in horizontally → the hand and plug rise behind the card; the chart line draws. Duration: first paint to settled **~3 s, frame-counted at 3 fps (±0.33 s)**. Easing: ease-out (observed visually). Plays once; no loop. End state: fully readable still. Reduced motion: the same composition appears (`captures/ref/ref-ct-d-rm-first.png`; whether the entrance is skipped was not measured).

**Scroll into the planner field.** Trigger: scroll. The dark hero hands off to a full-bleed pale map panel; the product cards (vehicle settings, the "Amsterdam to Warsaw" result with route breakdown, a station pop-over) are already in place over the map; mid-scroll the screen is coherent (`ref-ct-d-02b-midscroll.png`). Anchor: the map. **The signature is compositional, not kinetic: inputs and the computed result sit together on one shared ground.**

**Planner recalculation.** Trigger: click "Calculate route". The result panel *replaces* the input form; to change one assumption the user closes the result (✕), edits the form (values kept), and presses Calculate again (no auto-recalculation). A modal "Calculating route · We are currently computing the optimal route based on your configuration. This may take few seconds." with an indeterminate orange sweep bar and **Cancel** covers the panel while real routing happens (honest loading). New result: 11h 20m / 4 stops → 11h 40m / 5 stops (battery 80 % → 50 %); **nothing marks what changed**; the map route redraws. Duration: not measured for the desktop recalculation; the mobile first calculation took 8.78 s from tap to result (logged with `Date.now()`, `work/mob-log.txt`). Context is lost during the wait (the edited field is hidden by the modal).

### reference-to-motion breakdown (homepage opening + scroll, MOVES reference)
- **Pace:** one opening beat of ~3 s, then the page holds; each scroll section holds until the user moves.
- **Change:** dark type panel → pale map field by a hard edge (rounded panel ends, next panel begins), no crossfade.
- **Type:** large light serif headline, centred, arrives whole (no per-letter reveal); UI text is small sans inside cards.
- **Colour and light:** warm near-black and cream; one orange used only for CTAs and speed streaks; photography of one real object.
- **One idea:** *the plan and the settings that produced it are visible together on one ground.*
- **Look line (EduYoung, not Chargetrip):** charcoal #242425 and white, greys #DDDDDD/#EEEEEE, teal #2DB8BC on one action only, Noto Serif KR headings + Noto Sans KR UI, ease-out, no bounce. (Chargetrip's logo, copy, orange and photography excluded.)

## 2. Current prototype behaviour (Route)

| Clip | What it shows | Evidence |
|---|---|---|
| `proto-answer-to-slip.mp4` | Send the nursing question → answer + slip fill | RECORDED · LIVE |
| `proto-edit-recalc.mp4` | City edit, two start edits 0.56 s apart, an English edit 1.35 s later | RECORDED · LIVE |

| Sequence | Trigger / focal / anchor | Motion (source) | Observed | Decision |
|---|---|---|---|---|
| Message enter | Send / new bubbles / thread | opacity + 6 px, 220 ms, 60 ms stagger (`route.js:412`, inferred from source) | Answer arrives whole, immediately | **change**: keep the 220–240 ms rise, drop the stagger (MOTION §4: no stagger in the workspace) |
| Token → chip flight | First answer / tokens fly to the assumption bar | WAAPI 460 ms ease-in-out, 70 ms stagger, desktop only (`route.js:486–492`) | Visible in the clip as chips appearing in the bar | **change**: replace the flight with the chip appearing in place plus a "반영됨" mark; provenance stays in the chat token |
| Value swap + previous value | Chip edit / changed slip rows / slip | value slides up 55 % over 260 ms ease-out; struck previous value and tint removed after **2.6 s** (`route.js:510–525`) | Correct for one edit. A second edit inside 2.6 s replaces the diff (2027.08→2028.02, original 2027.07 lost); an edit on another condition erases the marks at once | **change**: instant swap; persistent previous value per condition; 1.2 s merge window (study) |
| Spine ink | Plan first complete / spine | scaleY 0→1, 520 ms (`route.js:532`) | Decorative draw of the timeline | **remove**: it redraws the plan for effect (MOTION §13.2) |
| Editor popover | Chip click / popover / chip | 180 ms, origin at the chip (`route.js:923`) | Origin-aware, quick | **keep** |
| Press | Pointer down | scale 0.97, 120 ms | — | **keep** |
| Loading | — | none: the engine is synchronous | No loader, no fake progress | **keep** (no indicator is the honest state) |
| Summary of what recalculated | — | absent; only a chat log line | The chat log is the only full record | **introduce**: "조건 1개를 바꿔 항목 N개가 다시 계산됐어요" in `aria-live="polite"` |

## 3. Proposed treatment (spec + study)

Study: `studies/study-motion.html` (Play / Pause / Replay / 움직임 줄이기 outside the frame; keyboard: Tab reaches 재생 then 일시정지, verified in `R/tools/route-motion-rec.js`). Recording: `motion/study-motion.mp4` + `study-motion.jpg` (PROPOSED). Frames: `studies/study-motion-frame-0.0s.png`, `-3.0s`, `-6.5s`, `-7.6s`, `-9.5s`, `-reduced-7.6s.png`.

Spec (written in the `animate` order; brief format from `motion-brief-writer`):
1. **Purpose:** show exactly what recalculated after one condition changes, without moving the student's eye away from the slip.
2. **Trigger:** choose a value in the condition popover (click / Enter) or tap an answer chip.
3. **Start state:** workspace at rest, 시작 2027.07.
4. **End state:** new values in place; each changed row shows the struck previous value and a "다시 계산됨" label; the edited chip shows "변경함"; a summary line "조건 1개를 바꿔 항목 4개가 다시 계산됐어요"; one chat log line per change.
5. **Easing / duration:** press 160 ms ease-out (`--ey-dur-feedback`); popover 180 ms in / 140 ms out, `cubic-bezier(0.2,0,0,1)`; value swap **0 ms**; row tint #EEEEEE held 600 ms then faded over 900 ms linear (inside MOTION `--ey-dur-mark` 600–1200 ms); log line 240 ms rise. No count-up, no number tween, no stagger.
6. **Interruption:** picks less than 1.2 s apart are merged into one change (the slip shows first value → last value: 2028.02 → 2028.07, not the intermediate 2028.03; the log line is replaced, not stacked). An edit on a different condition does not clear the start-date marks.
7. **Reversal / exit:** marks clear only when the same condition is edited again (or dismissed); choosing the original value again removes the mark.
8. **Loading:** none, because the engine answers synchronously. If a future engine takes longer than 400 ms, a text status ("유미가 다시 계산하고 있어요") replaces the slip footer; no orb, beam or bar.

## 4. Customer benefit
A student or parent can change one assumption, look at the slip and still see what it was before, even after a second quick change or a change somewhere else. The current 2.6 s fade asks them to watch the right place at the right moment; the proposal leaves the evidence on the page until they act again.

## 5. Reduced-motion / mobile equivalent
- **Reduced motion:** no transforms, popover appears instantly, the tint is static and clears on the next edit, labels and struck values are identical (`study-motion-frame-reduced-7.6s.png`).
- **Mobile:** the condition editor is a bottom sheet (`--ey-dur-sheet-in` 260–360 ms, drawer curve, with a 닫기 button; no drag dependency). While the student is on the 대화 tab, the summary bar shows "다시 계산됨 4" and the 경로 tab carries the same count; the marks wait on the slip until it is opened.

## 6. Evidence status per claim

| Claim | Status |
|---|---|
| Chargetrip opening order and ~3 s settle | recorded, frame-counted at 3 fps |
| Chargetrip planner has no auto-recalc, honest modal with Cancel, no change marking | recorded + observed live |
| Mobile planner first calculation 8.78 s | measured (`Date.now()` log) |
| Route value-swap durations, 2.6 s fade, token flight, spine ink | inferred from source; behaviour recorded |
| Route loses the first diff on a quick second edit and erases marks on another edit | recorded (`proto-edit-recalc.mp4`) + screenshots |
| Proposed timings, merge window, persistence | proposed |
| KINHIVE signature card is static (no motion on the intros page in 10.5 s) | recorded (`ref-kh-signature.mp4`) |

## KINHIVE (separate)
`ref-kh-signature.mp4` (RECORDED · LIVE, kinhive.com/feature/ai-networking-matchmaking-women): the match card with "WHY YOU TWO" sits still over a colour photograph; no entrance motion was recorded in 10.5 s. KINHIVE contributes **no motion** to Route; its contribution is the reason text (see REVIEW.md).
