# Future Day v2: the opening, redesigned

Prepared 2026-12-10. The v2 preview is at https://jkoptico-creator.github.io/eduyoung-2027-future-day-v2/. The previous version stays live for comparison at https://jkoptico-creator.github.io/eduyoung-2027-future-day/.

## What changed and why

| Problem in v1 (client brief) | v2 decision |
|---|---|
| On a phone, the Opal card was the dominant object, so the brand people remembered was Opal | The card photo is gone. At 50% crop its background is out of focus and it only works with the card in frame. No third-party logo leads any frame. |
| The image stayed still while the motion happened in a thin strip underneath | The **route strip**: the photo area itself is the motion. Three panels (the harbour crossing, George Street, the campus) trade places. The open panel narrows into a "passed" sliver on the left while the next one opens, so the composition changes shape and the change is visible at arm's length. |
| "그날 아침까지, 함께 준비합니다" asked visitors to care about an unnamed morning and suggested support ends at arrival | The caption describes the scene: **오전 7:40 · 시드니, 첫 수업 가는 길**. The headline invites: **호주에서 어떤 공부를 해 보고 싶으세요?** The supporting line says what you receive: a personal study plan, straight away. |
| Brochure layout: a form on one side, a big photo on the other | On desktop and phone alike, the photo runs full-bleed on top. The headline and the question box sit on paper beneath it, in one reading order. |
| Visitors couldn't see what they would receive | From frame 0 a tab **"● 내 계획표 예시"** sits on the caption. At the end, the caption **grows into a fragment of the plan** (start month · two cities · the next thing to confirm, with the consultant), in the same slip used in the saved itinerary. |
| The comparison divided A$42,000 by 12 for both cities | Facts shared by both cities appear once (budget, monthly figure, season, time difference). The side-by-side space shows **EduYoung's featured courses per city**: school, campus, intakes and 2027 annual fee, from official school pages checked 2026-12-10, plus what that fee means against the student's budget. Where no course exists, the cell shows the exact question the consultant will check. For a budget that includes living costs, the page **states feasibility honestly** using the student-visa living-cost figure (A$29,710 a year, Home Affairs). |
| The consultant handover didn't show what the consultant would pick up | **상담사가 이어서 확인할 질문** shows one specific question built from their own budget, cities, field and the course facts, plus their conditions as chips. Their own conditions start switched on, while the full plan and extra notes start off. Nothing is sent until they send it, and the screen says so. |

## Media: what was looked at, what was chosen

The search covered the whole indexed library (3,373 items), not only files already in the prototype. Candidates were checked at phone size (`shots/`, `comps/`).

- **Chosen sequence, Sydney (geographically credible):**
  1. Ferry crossing the harbour past the Opera House (Shutterstock, licensed).
  2. George Street by the QVB, with light-rail tracks and a cyclist. This is **EduYoung's own Sydney shoot** (`Eduyoung-Sydney-65.jpg`).
  3. The University of Sydney Main Quadrangle, with students crossing the lawn (Shutterstock, licensed).

  The route is a real commuter pattern: ferry into Circular Quay, through the city along George Street, to campus. The arrival scene is captioned **캠퍼스 도착** without naming the university, and the morning is credited in the footer as an illustrative scene.
- **Rejected:**
  - The Opal-card wharf photo (Opal logo; out-of-focus background without the card).
  - Brisbane: the only licensed transport image is a Wikimedia CityCat, and the only owned Brisbane photo is a QUT sign. A QUT sign is a third-party logo and chooses a school for the student.
  - Melbourne: skylines only, no commute or campus sequence.
  - The Opera House timelapse video: one view and no person, so no sequence.
- **Grade:** colour kept but muted (saturation about 0.5, slight warm balance) so three different sources read as one morning.

## Three compositions compared (internal)

`comps/sheet-390.png`, `comps/sheet-1440.png`

| | Composition | Verdict |
|---|---|---|
| A | Photo on top, type below, caption grows into a plan slip | Strongest photo, but a familiar layout; the motion would only be cuts |
| B | Giant "7:40" numerals with the photo seen through them | Memorable, but the place becomes texture; people disappear |
| **C** | **Route strip: three panels of one route trade places** | **Chosen.** The layout itself moves, the three steps read as a journey (and as an itinerary), and the end state keeps the earlier steps as slivers. A's caption-to-plan slip was combined into it. |

## Motion

- **Timeline:** 0–1.5 s, ferry open with a slow push and the image drifting with the ferry. 1.5–2.15 s, cut to George Street (clip-path + translate, ease in-out for on-screen travel). 2.95–3.6 s, cut to campus. 3.75–4.25 s, the plan fragment rises out of the caption. Still from **4.5 s**, which keeps it under the 5-second WCAG 2.2.2 limit. No loop.
- **Anchor:** the caption never moves. Only its step text ("페리로 하버 건너기 → 조지 스트리트 지나기 → 캠퍼스 도착") and the three progress ticks change.
- **Priority:** any pointer, key, touch, wheel, scroll or focus finishes the sequence at once (`EYOpening.finish()`), so typing at 0.5 s works. Plays once per visit. "아침 다시 보기" replays it on request.
- **Frame 0** is a finished composition: the ferry panel open, the next two steps visible as slivers, the caption, headline and question box.
- **Reduced motion:** the composed end state, with all three steps visible and the plan fragment open. Nothing animates.
- **Planning tool:** the motion stays quiet, as before (instant edits with change marks, the comparison redrawn in place).

## Status in the UI

- Fees are dated ("2027년 학비") and attributed in a "기준" row.
- Plans are saved locally ("이 기기에만 보관돼요").
- Consultation requests are prepared, never sent ("아직 보내지 않았어요").
- Implementation notes (local rule-based engine, sample slip) stay on this board.
