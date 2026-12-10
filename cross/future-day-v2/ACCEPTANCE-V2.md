# Future Day v2: what was tested

Tested 2026-12-10 against the running preview (`localhost:8851`, the same files as the published v2).

**Devices:** Chromium (Playwright) device emulation only.
- Phone: 390×844 iPhone profile, with touch, an iPhone user agent and DPR 1–2.
- Short phone: 360×640.
- Phone with the keyboard open, approximated as a 390×470 viewport.
- Desktop: 1440×900 and 1280×720.

No physical phone, no Safari/WebKit and no screen reader were used. The real iOS keyboard was not exercised; the keyboard test only shrinks the viewport.

Scripts: `v2-notes/acceptance-v2.js` (results in `acceptance-v2.json`), `frames.js`, `record.js`, `tests/engine-test-v2.js` and `tests/engine-test-v2-extra.js`.

## Results

| Test | Result | Evidence |
|---|---|---|
| Engine regression (v1 suite on the v2 engine) | **278 / 278** | `tests/engine-test-v2.js` |
| v2 engine additions (courses, budget arithmetic, visa living-cost check, stated priorities, consultant question) | **11 / 11** | `tests/engine-test-v2-extra.js` |
| Browser acceptance (opening, keyboard, regression, unfamiliar question, change, reduced motion), run on localhost **and again on the published URL** | **21 / 21** | `acceptance-v2.json` |
| Accessibility scan (AccessLint, opening) | 0 violations | — |

## 1. Fresh visit, frame 0 and the first ten seconds

**Frame 0 is a finished composition at both sizes.**
- The ferry panel is open: the ferry is crossing in front of the Opera House.
- George Street and the campus show as the next two panels.
- The caption reads 오전 7:40 · 시드니, 첫 수업 가는 길 · 페리로 하버 건너기.
- The headline, the supporting line and the question box are all visible, with the EduYoung logo in the header.
- On a cold load the sequence starts once the three photos are decoded, after about 0.6 s. If they take longer than 3 s, the composed still is shown instead.

**The sequence:**
- 1.5 s: cut to George Street.
- 2.95 s: cut to the campus.
- 3.75 s: the plan fragment rises out of the caption.
- 4.5 s: still. Nothing moves after that, through the full ten seconds.

Evidence: `before-after-390.png`, `first-10s-v2.mp4`, `desktop-frame0.png`.

## 2. Typing during the opening

- Tapping the question box mid-sequence and typing "멜버른" ended the sequence in the same frame. Focus stayed in the box, the text was kept, and no animation was still running (`interrupt-v2.mp4`).
- With the keyboard open (390×470), the question box and its button stay visible.
- The opening controls are at least 44 px tall.
- There is no horizontal overflow at 360 or 390.
- At 360×640, "내 계획 알아보기" sits above the fold after a short-screen fix: its bottom edge is at 607 px, which is under the 640 px screen height.

## 3. Regression, unfamiliar question, change mid-flow, save, handover

**Regression: the Sydney/Melbourne design enquiry.**
- Kept: both cities, 2028년 2월, 42,000호주달러 · 생활비 포함, 영어 시험 전. No English score was asked for.
- The comparison shows the monthly figure once, plus a 두 도시 공통 row for season, time difference and living-cost note.
- Per-city courses:
  - **Sydney:** Torrens University Australia, Bachelor of Communication Design. 2027 intakes Feb/May/Jun/Sep. 2027 fee A$40,140 a year, which is 96% of the budget and leaves A$1,860 for living costs.
  - **Melbourne:** RMIT Bachelor of Graphic Design, A$48,000, which exceeds the budget on its own; and RMIT Fashion Enterprise, A$48,960.
  - Basis row: official school pages, checked 2026-12-10.
- The plan was saved before any contact step ("이 기기에만 보관돼요").
- The arrival week opens with the Sydney harbour photo and the slip "오전 7:40 · 시드니, 첫 수업 가는 길 · 2028년 2월 개강 첫 주 월요일 · 기차·페리로 첫 통학길 미리 가 보기". Melbourne gets its own tram line.
- The consultant section shows **상담의 핵심 질문**: "생활비 포함 첫해 42,000호주달러로 시드니나 멜버른에서 디자인 공부를 시작할 수 있을지, 학비가 더 낮은 과정으로 시작하는 편이 나을지 확인해요…". Their conditions appear as chips, and the switches show what goes to the consultant. Nothing is sent.

**Unfamiliar question (written for this test):** "워홀 끝나면 멜버른에서 요리 배워 보고 싶어요. 학생비자로 바꾸려고 하는데 내년 하반기쯤 시작할 수 있을까요? 모아 둔 돈은 2천만 원 정도예요."
- Understood: Melbourne · 요리(커머셜 쿠커리) · 2027년 (달 미정) · 2,000만 원. 유미 asked whether the amount is tuition only or includes living costs.
- The working-holiday → student-visa order was recognised and routed to the registered migration agent.
- No AUD arithmetic was done on a KRW budget.

**Change mid-flow:** Sydney was added as the second city.
- The condition was marked "바꿈", and the recalculation note listed 10 changed items.
- The arrival slip stays on **Melbourne** (the first city) with tram, and shows no Sydney photo. Sydney appears as its own line.

**Melbourne-only check:** "멜버른에서 디자인을 공부하고 싶은데 어디서 시작하면 될까요? 2028년 2월 시작이요."
- The arrival slip says 멜버른 · 트램, with no Sydney photo. The Sydney opening never becomes a promised Sydney commute.

## 4. Reduced motion

- The page renders as the composed still: two passed panels, the campus open, and the plan fragment visible. No animations exist (`document.getAnimations().length === 0`), and the replay button is hidden.
- The full journey still works. Evidence: `reduced-motion-390.png`.

## Bugs found and fixed during testing

- The arrival caption read "트램로". It now uses the 으로/로 particle rule ("트램으로").
- Year-only starts showed "미정" in the handover chips. They now show "2027년 (달 미정)".
- The arrival photo followed any city with a photo. It now follows only the student's first city.
- The replay button was 36 px tall; it is now 44 px.
- The decode timeout was 1.2 s and is now 3 s, so slow networks still see the sequence.

## Final round (after the independent review)

See `INDEPENDENT-REVIEW-V2.md`. Changes in this round:
- A plan tab visible from frame 0.
- Step numbers on the panels.
- A lighter focus style in the question box.
- An honest budget-feasibility line using the student-visa living-cost figure.
- Stated priorities kept, for example a cheaper-living city.
- An English-course timing row in the plan.
- Course names repaired.
- Korean particle and placeholder fixes.

All tests were re-run afterwards on the published URL.
