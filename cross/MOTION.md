# EduYoung MOTION.md (PROPOSED)

Motion director · 2026-12-10 · for the 2027 review studies and any build that follows.

> **Every rule in this file is PROPOSED.** EduYoung has **no documented brand animation**: no logo animation, no motion guideline and no timing rule (`R/brand/BRAND-BASELINE.md` §7). The only motion **Observed** on eduyoung.com today is a background-video hero, a transparent header that turns into a sticky charcoal bar on scroll, and a "SCROLL DOWN" disc. Their timing is **not measured**. Nothing here may be captioned as "official", "brand" or "EduYoung's" motion.
>
> Reads first: `R/brand/BRAND-BASELINE.md` (Verified/Observed/Proposed) and `R/brand/eduyoung-study.css` §6. This file extends the study tokens; it does not fork them. Playable reference: `R/cross/motion-system-demo.html`.
>
> Skills used to write it: `brand-intake` (the seven-part MOTION.md structure, the "Never" list and the shot-by-shot example), adapted. Reviewers may not ask the user questions, so the answers come from the brand baseline and gaps are marked **OPEN** instead of "ASK ME". `design-systems:motion-system` (duration and easing tokens, choreography rules, reduced motion at system level, "document what should NOT animate"). Durations and gates follow `animate`, `find-animation-opportunities`, `remove-animations`, `choreograph`, `review-animations`, `apple-design`, `gestures` and `interaction-design:interfaces-that-feel`. The full register is in `R/cross/skill-usage-motion.md`.

---

## 1. What motion is for at EduYoung (principles)

1. **Motion explains a change the student or parent caused.** It confirms that an input was heard, shows where something came from or went, or shows what recalculated. Anything else stays still. (Purpose test from `animate` / `find-animation-opportunities`: feedback, spatial consistency, state indication, preventing a jarring change. "Delight" is allowed only at rare, first-time moments.)
2. **Advice is never decorated.** Data a family is reading or deciding on (fees, dates, conditions, eligibility notes, the plan) does not move for style. It changes only when its value changes. (`remove-animations` functional-data gate.)
3. **Held still, carried between views.** Once a view is readable, nothing loops or drifts. The student's plan is one object that travels between homepage, workspace and saved itinerary. It is not rebuilt in each place. (Calibrated against Sofi: `benchmark-sofi/CALIBRATION.md`.)
4. **Honest timing.** No motion implies work that is not happening, progress that is not measured, or an event (booking, handover) that has not occurred.
5. **Quiet by default, complete without motion.** Reduced motion and sound-off are the baseline experience. Every state is fully readable with all animation removed.

## 2. Colour and type in motion (from the brand baseline)

| Item | Rule | Label |
|---|---|---|
| Teal `#2DB8BC` | Only on the one primary action per view, with a charcoal label (6.42:1). Motion never introduces teal anywhere else: no teal glows, sweeps, beams or progress bars. Pressed state uses `#208A8D` (Observed hover). | Observed colour / Proposed rule |
| Logo gradient `#6CBC88 → #3DB8BB` | Lives inside the logo files only. Never animated, never used as a progress ring, border beam or loading sweep. | Verified colour / Proposed rule |
| Change highlight tint | A neutral warm-grey tint (`#F1EFEA` on white; `#3A3A3B` on charcoal) plus a Korean text label. Never teal (teal means "act here"), never yellow or green (not in the palette). | Proposed |
| Type | Noto Serif KR headings, Noto Sans KR body (Observed). Text is never animated letter by letter or syllable by syllable (§10). | Observed fonts / Proposed rule |
| Texture and finish | Flat surfaces, hairline `#DDDDDD` dividers, no blur, glass, grain, glow or gradient sweeps in motion. | Proposed |

## 3. Spatial navigation (the plan is the anchor)

- **Anchor.** The header, the plan summary (도시 · 전공 · 시작 시기 · 예산 · 영어 시험) and the human-adviser route stay still while content changes around them. On mobile, the composer stays docked and the plan summary collapses to one line. Neither travels.
- **Direction.** Going deeper (비교 → 브리즈번 자세히) moves content in from the inline-end (right) with a short travel of 16–32 px. Going back reverses the direction and the path. A sheet rises from the edge nearest its trigger and leaves the same way. (`choreograph` §5, `apple-design` §7.)
- **Alternatives stay visible.** When a student compares cities, the other city stays on screen or one tap away as a named tab ("골드코스트로 돌아가기"). A view change never makes an alternative disappear without a visible way back.
- **Return to previous state.** Back restores the scroll position, the open item, the focus and the inputs exactly. Motion is the mirror of the forward move, at the same or a shorter duration.
- **Maps and routes (atlas, route).** The camera moves only on an explicit user request (tap a city, "전체 보기"). It never auto-flies on load or after an answer. Every map move has a list equivalent with the same content, and keyboard focus moves to that content, not to the canvas.
- **Scroll.** Native scroll only. No scroll hijacking, no scroll-scrubbed text, no parallax on advice content (Sofi's wheel-driven scenes are explicitly not carried over).

## 4. Timing and easing (ranges, justified by the interaction)

These are **design ranges for review studies**, not measured performance numbers. Each range is set by what the interaction has to communicate and how often it happens (frequency gate from `animate`). Pick one value per product inside the range and use it everywhere. The values in `eduyoung-study.css` sit inside these ranges: `--ey-dur-feedback: 160ms`, `--ey-dur-reveal: 280ms`, `--ey-ease-out: cubic-bezier(0.2, 0, 0, 1)`.

| Token (PROPOSED) | Range | Used for | Why this range |
|---|---|---|---|
| `--ey-dur-instant` | 0 ms | Keyboard-triggered actions, tab/segment switches seen many times per session, text value swaps | Frequent and keyboard actions must not wait for motion (`remove-animations` gate). The number changes instantly; the highlight (below) shows that it changed. |
| `--ey-dur-feedback` | 100–160 ms | Press response, chip/option selection, toggle | Must start on pointer-down and finish before the finger lifts. Above ~160 ms a press reads as lag (`find-animation-opportunities` press budget 100–160 ms; `apple-design` §1). |
| `--ey-dur-reveal` | 200–300 ms | A result, message or panel appearing in place; a view change inside the workspace | Long enough to see where content came from, short enough not to delay reading (UI budget under 300 ms, `review-animations` standard 4). |
| `--ey-dur-sheet-in` | 260–360 ms | Sheet, drawer or full-screen panel entering | Travels a large distance (up to the full viewport height). Sheets are the documented exception to the 300 ms UI budget, and too short a duration loses the origin (`find-animation-opportunities`: modals/drawers 200–500 ms). |
| `--ey-dur-sheet-out` | 180–260 ms | Sheet leaving, back navigation | The user has already decided to leave. Exits are shorter and simpler than entrances (`choreograph` §5). |
| `--ey-dur-mark` | 600–1200 ms | The change-highlight tint fading (§7) | This is a colour fade, not movement. It has to outlast the eye's jump from the edited field to the result, so it is far longer than UI movement. The label it leaves behind does not fade. |
| `--ey-wait-before-status` | 300–500 ms | Delay before any waiting indicator appears | Indicators on operations that finish sooner flash and read as a glitch (`remove-animations` over-engineering list). |

| Easing (PROPOSED) | Curve | Use |
|---|---|---|
| `--ey-ease-out` | `cubic-bezier(0.2, 0, 0, 1)` (already in `eduyoung-study.css`) | Everything that enters, appears, presses or changes state |
| `--ey-ease-sheet` | `cubic-bezier(0.32, 0.72, 0, 1)` | Sheets and drawers (the iOS-like drawer curve named in `animate` and `gestures`) |
| `--ey-ease-move` | `cubic-bezier(0.77, 0, 0.175, 1)` | Something moving from one place on screen to another (map camera, the plan card travelling) |
| linear | — | Only for an indeterminate loop that represents real pending work (§9) |
| spring with bounce | — | Only at the release of a drag on touch (`gestures`: bounce belongs at the end of a drag). Never on a button-opened sheet, never on text. |

**Never use `ease-in` on UI.** Never use `transition: all`. Animate `transform` and `opacity` (and `clip-path` where needed) only. (`animation-performance` hard rules.)

**Choreography.** One entrance per container. A panel's contents are already there when the panel arrives (`choreograph` rule 1). No stagger in the workspace. On the marketing hero, at most two beats (the Korean promise line, then the support line and action), ≤ 100 ms apart, with the total under 600 ms, once per visit.

## 5. Feedback primitives

| Moment | Trigger | Focal object / anchor | Motion | End state | Interruption |
|---|---|---|---|---|---|
| **Choose an option** (answer chip, e.g. "생활비 포함") | Click / tap / Enter / Space | The chip / the question | On pointer-down, `scale(0.97)` over `--ey-dur-feedback`. On release, the selected state appears: charcoal fill, white label and a ✓ glyph. Colour is never the only signal. Sibling chips dim to 60% opacity. They are not removed, so the choice can be changed. | The chosen value is written into the plan summary ("예산 기준: 학비+생활비"), with the change mark (§7). | Choosing another chip retargets from the current state (CSS transitions, not keyframes). |
| **Send a question** | 보내기 button / Enter in composer | The thread | The composer clears instantly and focus stays in it. The student's message appears at the end of the thread (opacity + 8 px rise, `--ey-dur-reveal`). The thread scrolls so the new message is visible, without smooth-scroll animation on long jumps. | Message visible. If the answer takes longer than `--ey-wait-before-status`, an honest status line appears (§9). | A second send while waiting queues visibly ("앞의 질문에 먼저 답할게요"). Nothing is lost, and nothing is double-sent. |
| **Edit a condition** (city, start date, budget, English test) | Field change / sheet "적용" | The edited field → the results that depend on it | The field confirms instantly (no motion). Dependent values swap instantly, then carry the change mark (§7). Results that did **not** change do not animate. | "다시 계산됨" label beside each changed item, plus the previous value. | Fast double edits: each edit cancels the previous highlight and restarts it from the current value. Values never animate through intermediate numbers (no count-up on advice data). |
| **Save the plan** | "계획 저장" | The save control | Press feedback (`--ey-dur-feedback`). The button label changes to "저장했어요" with a ✓, and a persistent line appears beside it with the real time ("12월 10일 오후 3:20 저장"). No toast that disappears before it is read. No confetti, no mascot "success" hop, no logo. | Persistent saved state plus the ways to open, print and share, each with its own privacy choice at the point of decision. | Saving again updates the timestamp in place. If saving fails, the message stays in place and offers a retry and a human route. |

## 6. Transition primitives

| Transition | Motion | Reduced motion |
|---|---|---|
| **Sheet open** (조건 편집, 상담사에게 보낼 내용 확인) | Rises from the edge nearest its trigger: `translateY(100%)` → 0 over `--ey-dur-sheet-in` with `--ey-ease-sheet`. The backdrop dims to 40% charcoal over the same time. Focus moves to the sheet title. The page behind does not scale or blur. | Appears in place: opacity over ≤ 150 ms. Focus moves the same way. |
| **Sheet close** | Returns along the same path over `--ey-dur-sheet-out`. Focus returns to the trigger. If conditions changed, the change marks (§7) appear in the page as the sheet leaves, in the same beat, not after it. | Opacity ≤ 150 ms; marks shown statically. |
| **Drag to dismiss** (mobile only, optional) | Tracks the finger 1:1. Dismisses on distance (> ~40% of the sheet) or velocity. Releases with a velocity-seeded spring with a little bounce. A visible "닫기" button always does the same thing without a gesture. (`gestures`.) | No drag dependence; the button closes it. |
| **View change** (비교 ↔ 자세히, workspace ↔ saved itinerary) | The old view exits while the new view enters (crossfade plus 16–32 px travel in the navigation direction, `--ey-dur-reveal`). Anchors (§3) do not move. | Crossfade ≤ 150 ms or instant. |
| **Return to previous state** | Mirror of the forward move, ≤ forward duration. Restores scroll, focus and inputs. | Instant, with state restored. |
| **Homepage → workspace (first entry)** | The plan card the student started on the homepage travels into its place in the workspace (shared-element move, 280–400 ms, `--ey-ease-move`). This happens once per session. It is the only allowed "big" move. | The workspace opens with the plan card already in place. |

## 7. Change highlighting: what recalculated

The family needs **one** change-highlight primitive. Today each concept invented its own (§16).

1. **Swap the value instantly.** Never count up, morph digits or tween numbers on fees, budgets or dates.
2. **Mark it.** The changed row takes the neutral tint and a small label: **"다시 계산됨"** for a recalculated result, **"변경함"** for the condition the student edited, and **"반영됨"** for a value set for the first time. The tint fades over `--ey-dur-mark`. The label stays.
3. **Show what it was.** The previous value stays visible beside the new one in muted, struck-through text: "~~A$35,000~~ → A$30,000" or "이전: 2027년 7월". It persists **until the next edit or until the student dismisses it**. It must never auto-fade on a timer. A parent reading later must still be able to see what changed. (Route's `was-out` fades the old value after 2.6 s, which is too fast for considered reading.)
4. **Mark only what changed.** If changing the city alters the living-cost note but not the start date, only the living-cost note is marked. A summary line, "조건 1개를 바꿔 항목 2개가 다시 계산됐어요", sits at the top of the results and is announced through `aria-live="polite"`.
5. **Uncertainty stays attached.** A recalculated item that is still unconfirmed keeps its qualifier beside the fact ("7월 개강 여부 확인 중"). Recalculation never removes a qualifier.

## 8. The mascot rule and the logo rule

**유미 AI (the Ü mascot, `P/08_ai-agent-mascot/`)** is a 2026-12-09 project asset in testing. It is Proposed, not an approved brand animation.

- **Subordinate to the task.** The Ü appears only as the AI adviser's avatar inside the conversation surface: 24–44 px in the thread header and beside answers, ≤ 96 px in the empty conversation state. It never appears on the plan, the saved itinerary, fee or date content, the human-adviser path, or the marketing hero as decoration.
- **States map to real events only.** `thinking` only while a request is actually pending. `speaking` only while text is actually arriving. `success` never for "예약 확정" or "상담사에게 전달됨" unless that event happened (REVIEW-COMMON). Saving a plan does not trigger `success` (§5).
- **No persistent loops.** `greeting` plays once per session. `idle` plays at most one cycle and then holds a still pose. A breathing avatar beside a long answer competes with reading.
- **Loading.** The mascot's documented `loading` state circles the Ü with "a brand-gradient ring (the 'O' from the logo)". That is the logo's O used as a spinner, which conflicts with the logo rule below. **Proposed change for the mascot owner:** replace the gradient ring with a neutral grey ring, or use the `thinking` pose with a text status, before the asset is used in a product.
- **Reduced motion.** Use the mascot's still poses (already supplied by its author).

**The corporate logo** (stacked and inline lockups, the gradient O, the Ü symbol used as the logo) is **never animated and never a loading indicator, preloader, progress ring, cursor or intro sequence.** It appears static, at the sizes in the brand baseline. The Ü in its mascot role (above) is the only exception, and only inside the conversation.

## 9. Loading honesty

- **Nothing for short waits.** No indicator for operations that finish within `--ey-wait-before-status` (300–500 ms).
- **Then say what is actually happening, in words.** "유미가 질문을 정리하고 있어요" while the request is pending. The text may change only when the system's state changes (request sent → answer arriving). Never script a sequence of fake steps ("학교 검색 중… 비자 확인 중… 예산 분석 중…") that the engine is not performing.
- **No progress animation without measured progress.** No percentage, no filling bar and no step tracker unless the value comes from real completed work. An indeterminate indicator (a neutral three-dot or ring, linear loop) is allowed only alongside the status text, and only while work is pending.
- **No streaming theatre.** Reveal answer text as it arrives. If the answer arrives whole (the rule-based engine), show it whole. Do not fake typing with a per-character animation.
- **Skeletons** only where content takes longer than ~300 ms and has a known shape. No shimmer loops on persistent surfaces.
- **Interruption.** If the student edits or asks again mid-wait, the old status is replaced, never stacked. A stale answer arriving later is labelled as answering the earlier question, or discarded.

## 10. Korean text reveal

- **Never animate Hangul below the word.** No per-syllable or per-character reveals, typewriter effects, scrambles or scroll-scrubbed colour fills. A reveal that pauses mid-어절 breaks reading. (Sofi's word fill halted mid-word in our capture: "use w|ith".)
- **Marketing hero only, once per visit.** A Korean heading may reveal **by line or by 어절 group** (opacity + ≤ 12 px rise, `--ey-dur-reveal` per beat, ≤ 100 ms between beats, ≤ 2 beats, total ≤ 600 ms). Break lines with `word-break: keep-all` and `text-wrap: balance`, never inside a word. (`staggered-word-reveal` defaults of 0.8 s per word with a 0.07 s stagger are too slow for Korean headlines; that skill is evaluated in the ahead and guide pair registers.)
- **Never on advice.** Answers, fees, dates, conditions, notes, the plan and the itinerary appear whole and immediately.
- **Reduced motion:** text is simply present.

## 11. Sound

- **Muted by default, always.** No autoplaying audio. The homepage's background video (Observed) stays muted, and any new video has visible controls.
- **No sound on send, receive, choose or save.** The product works entirely without sound.
- **One optional cue at most.** If a cue is added later, it must be opt-in (off until the student turns it on in settings), carry meaning (for example "유미의 답변이 도착했어요" when the tab is in the background and a long answer finishes) and have a visual equivalent. **OPEN:** no cue is proposed for the 2027 studies.
- **`add-sound` does not fit UI cues.** The installed skill adds a full licensed soundtrack (music + SFX, mastered to -14 LUFS) to a **video**. It is not a UI sound tool. Review board clips are muted per REVIEW-COMMON. Status: evaluated-rejected (register).

## 12. Reduced motion (system level)

Implement once at `:root` under `@media (prefers-reduced-motion: reduce)` and in the demo's toggle (`motion-system-demo.html`), not component by component (`design-systems:motion-system`):

| Normal | Reduced |
|---|---|
| Travel, scale, slide, sheet rise, shared-element move | Removed. Opacity crossfade ≤ 150 ms or instant |
| Change-mark tint fade | Static tint plus the "다시 계산됨" label, cleared on the next interaction |
| Press scale | Removed. Colour or border change only |
| Mascot loops | Still poses |
| Hero heading reveal | Text present on first paint |
| Map camera fly | Jump-cut to the new view; the list stays in sync |
| Indeterminate wait indicator | Static indicator plus the status text (the text carries the meaning) |

**The test:** with all animation disabled, every state (sent, waiting, recalculated, saved, sheet open, view changed) must be fully readable and nothing may stay at `opacity: 0`. Hidden start states that wait for an IntersectionObserver are a defect (`remove-animations` removal hazards).

## 13. Never (five things, named plainly)

1. Never animate the corporate logo, or use it (or its gradient O) as a loader, preloader or intro.
2. Never move, count up or redraw fees, budgets, dates or conditions for effect. Swap the value and mark it.
3. Never show progress, steps or "success" that did not happen.
4. Never reveal Korean text below the word, or gate content behind an intro, scroll hijack or reveal.
5. Never decorate with motion: no glows, beams, liquid metal, gradient sweeps, cursor ripples, laser or mesh backgrounds, or ambient loops on an advisory surface.

## 14. One example, shot by shot (the mandatory consultation)

Desktop workspace, normal motion. The student types the mandatory question (REVIEW-COMMON) into the composer.

1. **Send (0 ms).** The composer clears and keeps focus. The message rises 8 px into the thread over ~240 ms, ease-out. The plan summary does not move.
2. **Wait (after ~400 ms).** A status line appears under the message: "유미가 질문을 정리하고 있어요". The Ü avatar is in its still `thinking` pose (or animated `thinking` if motion is allowed). There are no fake steps.
3. **Answer (on arrival).** The answer appears whole (rule-based engine). Brisbane and Gold Coast appear side by side as two equal columns. The plan summary fills in "간호학 · 2027년 7월 · 첫해 A$35,000 · 영어 시험 아직" with the change mark on each newly set item. Three answer chips appear under the question "35,000호주달러에 생활비도 포함인가요?". They are present at once, with no stagger.
4. **Choose (student taps "생활비 포함").** The chip responds on press (~140 ms). It becomes charcoal with ✓. "예산 기준: 학비+생활비" is written into the plan with the mark. The siblings dim but stay available.
5. **Edit (student opens 조건 편집 and changes the start to 2028년 2월).** The sheet rises from the summary bar (~320 ms, drawer curve). On "적용" it leaves along the same path (~220 ms). In the same beat, "시험 준비 가능 기간" swaps from "약 7개월" to "약 14개월" with "이전: 약 7개월". "7월 개강 여부 확인 중" becomes "2월 개강 여부 확인 중". Both carry "다시 계산됨". The summary line reads "조건 1개를 바꿔 항목 2개가 다시 계산됐어요". The Gold Coast column is untouched and does not animate.
6. **Save.** "계획 저장" → "저장했어요 ✓" plus "12월 10일 오후 3:20 저장" beside it. Print and share options appear with their privacy choices. No mascot hop, no toast.
7. **Rest.** Nothing moves until the next input.

## 15. Keep / remove checklist (apply to every concept and study)

Ask of every animation:

- [ ] **Purpose:** can it be named as feedback, spatial consistency, state indication or preventing a jarring change? If not, **remove** it.
- [ ] **Frequency:** is it keyboard-triggered or seen many times per session? Then **remove** it, or reduce it to an instant swap plus a static mark.
- [ ] **Data:** does it move fees, dates, budgets, conditions or plan content for style? **Remove** it (keep only the §7 mark).
- [ ] **Honesty:** does it imply work, progress, a booking or a handover that is not real? **Remove** it.
- [ ] **Logo:** does it animate the logo or use it as a loader? **Remove** it.
- [ ] **Mascot:** is the Ü outside the conversation, looping, or celebrating an event that did not happen? **Change** it.
- [ ] **Korean:** does text reveal below the word, or on advice content? **Remove** it.
- [ ] **Budget:** is it inside the §4 range for its interaction? Is it ease-out, `transform`/`opacity` only, with no `transition: all`? If not, **change** it.
- [ ] **Interruption:** does a second input mid-motion retarget from the current state without stacking or losing input? If not, **change** it.
- [ ] **Reversal:** does back or close return along the same path and restore state and focus? If not, **change** it.
- [ ] **Reduced motion:** with motion off, is every state readable and nothing stuck hidden? If not, **change** it.
- [ ] **Stillness:** once settled, is the view completely still? If not, **remove** the loop.
- [ ] **Alternative:** does every drag, pan or map move have a tap, list or keyboard equivalent? If not, **add** one.
- [ ] **Teal:** does motion spend teal anywhere except the single primary action? If so, **remove** it.

Pass all items → **keep**. Fail purpose, data, honesty, logo or Korean → **remove**. Fail the others → **change**.

## 16. System evidence: motion drift across the five concepts

From the concepts' own CSS (read-only, `P/10_concepts-2027/sites/*/css`). This is code reading, not recorded behaviour. Pair reviewers own the recorded evidence in `R/pairs/<slug>/motion/`.

| Concept | UI ease-out curve | Press / UI durations | Change highlight they built | Reduced-motion code present |
|---|---|---|---|---|
| ahead | `cubic-bezier(0.32,0.72,0,1)` | 140 / 220 / 420 ms | `flash`: accent-soft background fading over 1.2 s on the goal select | yes (`ahead.css`, `ahead.js`) |
| atlas | `cubic-bezier(0.23,1,0.32,1)`, drawer `(0.32,0.72,0,1)` | 120 / 200 / 340 sheet / 420 bloom | `draw`: route stroke drawing in over 900 ms | yes |
| dossier | `cubic-bezier(0.22,1,0.36,1)` | 160 / 260 / 300 ms | `draw`: highlighter background-size sweep 520–700 ms, with stagger | yes (global 0 ms override) |
| guide | `cubic-bezier(.16,1,.3,1)` | 140 / 220 ms | `token-in`: **yellow `#FCE7A1`** flash over 900 ms (off-palette) | yes |
| route | `cubic-bezier(0.23,1,0.32,1)` | 120 / 200 ms | `was-out`: previous value shown, then faded at 2.6 s; totals background 700 ms | yes |

**Reading:** five ease-out curves, five change-highlight inventions (three colours, durations from 0.7 to 2.6 s) and no shared rule about the previous value. Each team solved "what recalculated" alone. Route's idea of showing the previous value is the strongest and becomes §7.3, without the timed fade. Guide's yellow and atlas/dossier's draw-in sweeps fail §2 and §13.5 as family motion. Durations all sit inside or near the §4 ranges, so the family fix is consolidation, not a re-time.

## 17. Production pipeline (decision for the review)

Decision recorded in `R/SKILL-USAGE.md` and in the register (`R/cross/skill-usage-motion.md`). In short: **keep the lead's default.**

- **Recorded behaviour:** Playwright recording → ffmpeg H.264 mp4 (`cap.toMp4`). Where `recordVideo` drops frames on GPU-heavy pages (Sofi), use CDP `Page.startScreencast` re-timed from frame timestamps (`R/tools/sofi-screencast.js`).
- **Proposed motion:** self-contained HTML/CSS/WAAPI studies with Play/Pause/Replay and a reduced-motion toggle, recorded to mp4 for thumbnails.
- **HyperFrames, its CLI/media/registry, website-to-hyperframes, remotion-to-hyperframes and remotion-video are rejected for this review.** They render seek-driven, deterministic **linear video**. The board needs **interactive** comparison (pause mid-motion, replay, toggle reduced motion, keyboard) and recordings of live sites' real behaviour. These tools cannot record a live site's interaction, and the studies are already HTML. Neither tool is installed. Rendering a test would mean downloading and running an npm package, which was not done.

## 18. OPEN decisions for the client

- Approve or replace the token values inside the §4 ranges (the studies use 160 / 280 ms and `cubic-bezier(0.2,0,0,1)`).
- Approve the change-mark tint and the label wording "다시 계산됨".
- Ask the mascot owner to replace the gradient-O loading ring (§8) before any product use.
- Decide whether any optional sound cue is wanted (§11). Default: none.
- Decide whether the homepage→workspace plan-card move (§6) is built, or the workspace opens with the card in place.
