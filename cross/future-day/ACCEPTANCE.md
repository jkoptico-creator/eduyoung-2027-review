# Acceptance self-test · future-day build

Run on 2026-12-10, local build served from `site/` on `http://localhost:8127/`. Environment: headless Chromium (Playwright via `R/tools/cap.js`), desktop at 1440×900 and phone at 390×844 with Chromium touch emulation (iPhone UA). Scripts:
- `tests/acceptance.js`: **54/54 checks pass**. Log in `evidence/acceptance.log`, data in `evidence/acceptance.json`.
- `tests/engine-test.js`: **124/124 pass**. Log in `evidence/engine-test.log`.

Screenshot provenance is in `evidence/captures.json`. The verdicts below are the builder's own judgement. The independent reviewer should treat them as claims to check.

## 1 · Opening frozen on its first frame: does it already look like an art-directed EduYoung campaign?

**Yes, in my judgement.**
- At t=0 (`?freeze=1` pauses the sequence at its first frame) the page is a finished editorial composition: a 64 px serif headline on paper, the composer with the one teal action, the example chips and the consultant link on the left, and a 2.0× mono close crop of the CityCat crossing under the Story Bridge on the right.
- The ribbon runs along the bottom: 오늘 → 준비 → 출국 → 도착 첫 주 · 월요일, then the hours of one morning.
- On the phone, the close crop comes first and the headline and composer stay inside the first viewport.
- Script checks: the headline, composer, send button and consultant link are all inside the first viewport at both sizes; there is no internal wording and there are no console errors.

Evidence: `evidence/01-first-frame-1440.png`, `01-first-frame-390.png`; end states `01-end-state-1440.png`, `01-end-state-390.png`; four alternatives compared in `ART-DIRECTION.md`.

Weakness: the phone close crop is limited by the frame (the ferry sits near the left edge of the original photograph), so the pull-back on the phone is gentler than on desktop.

## 2 · First ten seconds at 390×844: a memorable moment? Can you interrupt immediately by tapping and typing?

**Yes.**
- From 0 to 3.25 s the photo pulls back from the crossing to the full bridge while the ribbon marker travels 06:00 → 07:40.
- From 3.15 to 4.05 s the leader line draws up to the ferry and the stamp "07:40 · 브리즈번강, 캥거루 포인트" settles.
- After that the page is completely still (0 running animations, checked).
- Frames: `evidence/02-phone-0000ms.png` … `02-phone-4300ms.png`. Uninterrupted clip: `evidence/phone-first-10s.mp4` (poster `.jpg`).
- Interruption (script): about 450 ms after load the sequence is running. A tap on the composer jumps it to the end state with 0 running animations and the start state removed, the field takes focus, and "브리즈번 간호" is typed into it (`02-interrupt-tap-type.png`).
- The composer also accepts focus and typing before the page has finished loading (checked).

## 3 · An unfamiliar question, then one constraint changed: does the itinerary respond visibly AND accurately?

**Yes.**

**Question:** "시드니랑 멜버른 중에 IT 석사 하려고요. 직장인이고 아이엘츠 6.5 있어요. 내후년 초 시작."
- Both cities are kept: 시드니 · 멜버른 in two equal columns.
- Start 2028년 2월 and IELTS 6.5 are kept, and no score is asked for.
- The time difference is correct for a February start in daylight saving: "서울보다 2시간 빨라요 · 서머타임 기간" in both columns.

**Change:** start → 2028년 7월.
- The condition chip shows ~~2028년 2월~~ → 2028년 7월 [바꿈].
- The season shows ~~2월 · 여름~~ → 7월 · 겨울 [바뀜] per city.
- The time difference shows ~~2시간 빨라요 · 서머타임 기간~~ → 1시간 빨라요 · 서머타임 아닌 달.
- Course intake, preparation months, timeline dates and the consultant check all recalculate.
- The summary reads "시작 시기를 ‘2028년 7월’로 바꿔 일정과 확인할 점을 다시 정리했어요 · 바뀐 항목 N개".
- The 34 struck previous values are still visible 2.5 s later (no timer).

Evidence: `evidence/03-unfamiliar-plan.png`, `03-unfamiliar-recalc.png`, `03-unfamiliar-recalc-table.png`.

**Client chain on desktop (the nursing question):**
- Both cities are kept, and Yumi answers "어디가 예산에 더 맞을까요?" honestly (no verdict without school and accommodation quotes).
- She asks "35,000호주달러는 학비만인가요, 생활비까지 포함인가요?" and never asks for an English score.
- Answering "생활비까지 포함이에요" shows ~~학비만? 생활비 포함?~~ → 생활비 포함 and adds "숙소 형태별 생활비 확인" to preparation.
- Personal title "나의 브리즈번·골드코스트 간호학 유학 계획". Chapters 준비 → 출국 → 도착 첫 주 → 정착 → 그 다음.
- Save works before any contact field (none exists), and the plan is restored after a reload.
- `evidence/04-desktop-words-travel.png` (the student's words mid-move), `04-desktop-plan.png`, `04-desktop-scope-answered.png`, `05-itinerary-cover.png`, `05-arrival-week.png`, `05-itinerary-full.png`.

**Consultant step:**
- 7 share switches, all off by default.
- The checks cover the July intake in both cities, a pathway English course, combined tuition + living within 35,000호주달러 per city, student-visa funds (registered migration agent) and nursing-registration English.
- After "이 내용으로 상담 요청 준비하기" the status reads "요청 내용이 준비됐어요 · 아직 보내지 않았어요", and only the items switched on are included.
- Channels: the phone link and https://eduyoung.com/contact-us/.
- No 전달됨, 예약 확정, 신청 완료 or 완료 anywhere.
- `evidence/07-consult-before.png`, `07-consult-prepared.png`.

**Print/PDF:** `evidence/print.pdf` (6 A4 pages) and `06-print-preview.png`. The cover has the stacked logo and the date, the plan shows current values only, and no controls are printed.

## 4 · Reduced motion: composition, meaning and full journey intact?

**Yes.**
- First paint is the end-state composition: no sequence, 0 animations, stamp at opacity 1.
- The words don't fly; the conditions are present at once.
- Change marks are static and labelled, and previous values stay struck through.
- Save and the consultant step complete.
- No element with text is stuck at opacity 0.

Evidence: `evidence/08-reduced-first.png`, `08-reduced-plan.png`, `08-reduced-full.png`.

## Also checked

| Area | Result |
|---|---|
| 360 px | No horizontal overflow on the opening, nor with a worst-case question (long text, 3 cities, a "1억 2천만 원" budget, no score). Three columns compared (`09-360-*`) |
| Accessibility | axe-core 4.x (WCAG 2.0/2.1/2.2 A–AA) on the restored plan with the consultant status open: **0 violations**, after fixing two contrast issues and a scrollable `pre` found in the first run. Focus returns to the condition chip after editing; Escape closes the editor. No screen reader run |
| Robots | `<meta name="robots" content="noindex,nofollow">` and `robots.txt` with `Disallow: /` |
| Weight | Desktop first load ≈ 368 KB over 9 requests. Fonts ≈ 70 KB (Korean unicode-range subsets, 3 weights). Hero image 125 KB / 310 KB (srcset) |
| Copy | No "데모/프로토타입/샘플/시안", engine or animation wording in any captured state (script check on the body text at load, after the plan and after the consultant step) |

## Mobile journey recording

`evidence/mobile-journey.mp4`: 390×844, encoded at 780 px wide, about 25 s, uninterrupted, with poster `mobile-journey.jpg`. It shows:
1. the opening playing out;
2. a tap into the composer and the client's nursing question being typed;
3. the words travelling into the conditions;
4. the budget-scope question answered "생활비까지 포함이에요", with the plan marking what changed;
5. the comparison;
6. the itinerary and arrival week;
7. "계획 저장" with the saved time.

The Playwright screen recording drops some frames, so the motion is smoother live.

## Not verified

Frame timing on a physical phone, screen-reader announcements, Safari/WebKit rendering, and real sending (none exists).

---

## Fix round (after `review/INDEPENDENT-REVIEW.md`, 2026-12-10)

Re-run results:
- `tests/engine-test.js`: **177/177**. That is the original 124 plus 53 new checks for fixes 1, 2 and 8.
- `tests/acceptance.js`: **77/77**. That is the original 54 plus 23 fix-round checks. All phone contexts use Playwright `isMobile: true` + touch at 390×844.
- The reviewer's own scripts were re-run on copies in `work/review-rerun/`, so the review evidence was not overwritten.

| # | Fix | How it was verified | Result |
|---|---|---|---|
| 1 | Study level drives routes. The engine parses `degree` (석사/대학원/MBA → master, 대학원 디플로마, 디플로마, 학사). Master routes: "영어 과정 먼저 → 회계학 석사 · 회계학 석사 바로 입학 · Graduate Certificate → 회계학 석사 연계" | Reviewer `s11-level.js`: every 석사/대학원 question returns master routes. `s6-qs.js` acct/mixed: no "학사" anywhere. Engine F1 checks cover routes, comparison, itinerary, title and checks for 7 master questions | Pass |
| 2 | A year-only start is kept: "2028년 (달 미정)". The itinerary is built on a labelled provisional month ("2028년 2월을 기준으로 짰어요…"). A month chip question follows (1월/2월/4월/7월/10월/아직 모르겠어요). Answering "7월" keeps 2028 and marks the change | `s11-level.js` and `s6-qs.js` parent show "시작 2028년 (달 미정)" with an itinerary. Acceptance F2 (`evidence/F2-year-month-chips.png`) | Pass |
| 3 | The opening no longer ends on resize unless the width changes by more than 40 px. Scroll only interrupts after a 24 px user scroll. `visualViewport` triggers a relayout | Reviewer `s3-why.js` (`isMobile`): `resize@1234`, then **END@5353**; desktop END@5163. Acceptance F3: END at about 4.95 s, with stamp and leader present (`F3-phone-2200ms.png`, `F3-phone-5600ms.png`, `phone-first-10s.mp4`) | Pass |
| 4 | The first frame has a person. A POV hand holds a transport card at Circular Quay, Sydney (licensed stock `th-5ebe6fa4`, mono). The headline is set on the image at both sizes. The close crop on the card pulls back to the harbour, and the leader line and stamp "07:40 · 서큘러 키, 시드니" land on the card. Source 1800 px for a 390/821 px frame | Candidates A (Quay) and B (students walking, `th-8aeac50f`) rendered at 390 and 1440 with `?freeze=1` and at the end state: `art-direction/fix-round/`. Acceptance F4: headline inside the frame, source ≥ 2× frame, truthful caption (`F4-first-frame-390/1440.png`) | Pass (A chosen) |
| 5 | No overflow: inline stamps and marks wrap, and phone chips wrap instead of scrolling sideways | Reviewer `s9-ov.js` after a start change: `iw 390, sw 390`, 0 elements beyond 391. `s8-misc.js` at 390/360: n = 0 | Pass |
| 6 | Itinerary, consultant summary, print and copy show current values only. One dismissible "최근 바뀐 조건 · 시작 2027년 7월 → 2027년 8월" note. Strike-through stays in the plan section | Acceptance F6: 0 `del`/`.was` in `#itinerary` and `#consult`, struck values present in `#plan` (`F6-itinerary-current-values.png`, `F6-consult-current-values.png`) | Pass |
| 7 | A sticky phase index (준비 · 출국 · 도착 첫 주 · 정착 · 그다음) uses the ribbon motif: hairline, dots, and "07:40" over the arrival week. It sits under the header, tracks the current phase with `aria-current`, and is reachable by Tab. Each chapter has a large month numeral and one pull fact | Acceptance F7: one tap on 정착 brings it under the index, which stays at the top (`F7-phase-index-settle.png`) | Pass |
| 8 | "확인 중" → "확인 필요" everywhere. The living-cost consequence is stated plainly ("학교와 숙소를 고를 폭이 좁아질 수 있고, 학생비자 재정 증빙 기준과도 맞춰 봐야 해요"). WHV-first gets a note, a comparison row, a "워킹홀리데이 기간" phase before 준비 (when a study start is known) and a consultant check | Rendered text has no "확인 중" (acceptance and engine F8). `s6-qs.js` whv shows the WHV note | Pass |
| 9 | The flight is 1050 ms per phrase with a 150 ms stagger. A "다시 보기" button replays it. Tapping still skips | Acceptance F9 reads the animation timings (1050 ms each) after "다시 보기" (`F9-replay-midflight.png`) | Pass |
| 10 | The composer is kept above the keyboard (`visualViewport` + `scrollIntoView` when the viewport is ≤ 640 px tall), with a visible focus state: a ring on the row plus a bar in the field | Reviewer `s8-misc.js`: `#q` 243–304 inside 500. Tab walk shows a ring on `#q`. Acceptance F10 (`F10-keyboard-500h.png`) | Pass |
| Lead | The explanation under the composer is shortened to one line ("조건은 담당 상담사가 학교 기준으로 다시 확인해요 · 입력한 내용은 이 기기에만 저장돼요"). The full AI disclosure moved to the consultant step and the footer. Chips are compact on phone | `F4-first-frame-390.png` | Done |

**Re-recorded:**
- `evidence/mobile-journey.mp4`: 25 s, uninterrupted, 390×844 with `isMobile`, 780 px wide, poster `.jpg`.
- `evidence/phone-first-10s.mp4`: 10 s with `isMobile`. The pull-back, leader line and stamp play in full.

**Still open:** a check on a real phone, a screen reader and Safari.

---

## Fix round 2 (coordinator's phone-size acceptance run)

Re-run results:
- `tests/engine-test.js`: **278/278**. That is 177 earlier, 100 new for the 26 questions (understanding, no "확인 중", no school content for non-school targets, no "자녀의" title for self, no 학사 routes for master targets), and the field and month-word guards.
- `tests/acceptance.js`: **83/83** with `isMobile`.
- Reviewer scripts (on copies in `work/review-rerun/`):
  - `s3-why`: mobile END@5567 despite resize@1415;
  - `s9-ov`: iw/sw 390, 0 elements past 391 px;
  - `s8-misc`: 0 overflow at 390/360, `#q` at 243–304 of 500;
  - `s6-qs`: no "확인 중", no errors;
  - `s11-level`: master routes, and "2월에 석사" no longer becomes a field.

| # | Fix | Result |
|---|---|---|
| 1 | **Misread fixed.** Phrases like "고등학교/대학/전문대/디플로마 … 졸업·나왔·마치고" are masked as background before the field, level and child are read. The applicant is the student unless 자녀/아들/딸/아이 appears, and a school grade without a parent cue is the student's own background. New fields: 요리(커머셜 쿠커리), 호텔·관광 경영, 미용(헤어), 항공정비 (all VET diploma), and 와인 양조. An unknown field is kept verbatim with "· 상담사 확인" (e.g. "플로리스트 · 상담사 확인") and never swapped. The coordinator's question now gives "나의 퍼스 요리(커머셜 쿠커리) 디플로마 유학 계획" with VET routes | Pass |
| 2 | 25 questions written by a subagent that never saw the engine, plus the coordinator's case (`tests/questions-25.jsonl`, ground truth per field). Run through the engine (`tests/q26.js`) and through the interface (`evidence/q26-ui.json`). The first run had 3 misreads (a "1억 정도" budget, "호주달러로 4만", and "고3 딸 … 디자인 학사" read as school); all are fixed | **26/26** |
| 3 | "범위 확인 중" → "범위 미정". Grep of `site/` finds no "확인 중", and no "확인 중" appears in any rendered state across the 26 questions | Pass |
| 4 | Frame 0 is now a gentle 1.2× version of the end crop, not a card close-up. Desktop uses the full-width frame, so the card is a detail and the harbour gives the place. At the end the 07:40 stamp covers the card's wordmark (85% at 390, 100% at 1440, measured) | Pass (`F4-first-frame-*.png`, `R2-end-*.png`) |
| 5 | The desktop left column starts with a serif kicker "유미에게 물어보기" aligned to the headline. The paragraph is one sentence under it | Pass (`F4-first-frame-1440.png`) |
| 6 | Every city has a generic stamp ("퍼스 · 숙소 근처 역", "시드니 · 숙소 근처 역이나 선착장" …). Only Brisbane plans use the Kangaroo Point photo and place. Plans with no city say "도시를 정하면 첫 통학길을 붙여 드려요" (this also fixed a crash for city-less plans) | Pass |

### 26 questions → what was understood

The "understood" column is the condition strip as rendered in the interface (390×844, `isMobile`). "Correct?" compares the engine's reading with the independent ground truth on applicant, level, field, cities, budget amount, currency and scope, start, English and working holiday.

| # | Question | Understood (interface) | Correct? |
|---|---|---|---|
| 1 | 고등학교 졸업했고 브리즈번에서 커머셜 쿠커리 디플로마 하고 싶어요. 학비만 2천만 원 정도 생각하고 있는데 내년 7월에 시작 가능할까요? | 도시 브리즈번 · 분야 요리(커머셜 쿠커리) 디플로마 · 시작 2027년 7월 · 첫해 예산 2,000만 원 · 학비만 · 영어 아직 말하지 않았어요 | ✓ |
| 2 | 중2 딸아이 골드코스트로 조기유학 보내고 싶은데요 생활비 포함해서 1년에 1억 정도면 될까요? 2028년 1월 텀1 입학 생각 중이에요 | 도시 골드코스트 · 분야 중·고등학교 · 시작 2028년 1월 · 첫해 예산 1억 원 · 생활비 포함 | ✓ |
| 3 | 지금 워홀로 케언즈에 있는데요, 워홀 먼저 하고 학생비자로 바꿔서 미용 공부하려고 해요. 헤어 쪽이요! 아이엘츠는 5.5 나왔어요 | 도시 케언즈 · 분야 미용(헤어) · 시작 시작 시기 미정 · 첫해 예산 아직 말하지 않았어요 · 영어 IELTS 5.5 | ✓ |
| 4 | 대학 졸업하고 회계 석사 하려고 하는데 시드니랑 멜버른 중에 어디가 나을까요? 내년 초 입학 목표고 IELTS 6.5 있어요. | 도시 시드니 · 멜버른 · 분야 회계학 석사 · 시작 2027년 (달 미정) · 첫해 예산 아직 말하지 않았어요 · 영어 IELTS 6.5 | ✓ |
| 5 | 고3인데 내년에 졸업하고 바로 호주 간호학과 학사로 가고 싶어요ㅠ 영어 시험은 아직 안 봤고 학비랑 생활비 합쳐서 연 5천만 원 정도 가능하대요 | 도시 도시 미정 · 분야 간호학 학사 · 시작 2027년 (달 미정) · 첫해 예산 5,000만 원 · 생활비 포함 · 영어 영어 시험 전 | ✓ |
| 6 | 전문대 유아교육과 나왔어요. 호주에서 유아교육 학사로 편입 가능한지 궁금해요. 예산은 호주달러로 4만 정도요 | 도시 도시 미정 · 분야 유아교육 학사 · 시작 시작 시기 미정 · 첫해 예산 40,000호주달러 · 학비만? 생활비 포함? · 영어 아직 말하지 않았어요 | ✓ |
| 7 | 디플로마 졸업했는데 학사 편입하고 싶어요. IT 쪽이고 지금 멜버른 살아요. 2027년 7월 학기 가능할까요? | 도시 멜버른 · 분야 IT 학사 · 시작 2027년 7월 · 첫해 예산 아직 말하지 않았어요 · 영어 아직 말하지 않았어요 | ✓ |
| 8 | 항공정비 배우고 싶은데 호주에 디플로마 과정 있나요? 브리즈번이나 케언즈 쪽이면 좋겠어요. 학비만 A$45,000까지 가능해요 | 도시 브리즈번 · 케언즈 · 분야 항공정비 디플로마 · 시작 시작 시기 미정 · 첫해 예산 45,000호주달러 · 학비만 · 영어 아직 말하지 않았어요 | ✓ |
| 9 | 초등학교 4학년 아들 엄마예요. 내후년 봄학기쯤 애들레이드나 퍼스로 같이 가서 학교 보내려고 하는데 비용이 얼마나 들까요? | 도시 애들레이드 · 퍼스 · 분야 초등학교 · 시작 2028년 (달 미정) · 첫해 예산 아직 말하지 않았어요 | ✓ |
| 10 | 영어 잘 못해요ㅠㅠ 일단 어학연수 6개월 정도 하고 싶은데 브리즈번 괜찮을까요? 3월부터요 | 도시 브리즈번 · 분야 어학연수 · 시작 2027년 3월 · 첫해 예산 아직 말하지 않았어요 | ✓ |
| 11 | 사회복지 석사 생각 중인데요 학부는 경영학 전공했어요. PTE 65 있고 2028년 하반기 시작 예정이에요. 캔버라도 괜찮은지 궁금해요 | 도시 캔버라 · 분야 사회복지 석사 · 시작 2028년 (달 미정) · 첫해 예산 아직 말하지 않았어요 · 영어 PTE 65 | ✓ |
| 12 | 그래픽 디자인 디플로마 하고 싶어요. 골드코스트에서요. 생활비까지 해서 3천만 원이면 빠듯할까요? | 도시 골드코스트 · 분야 디자인 디플로마 · 시작 시작 시기 미정 · 첫해 예산 3,000만 원 · 생활비 포함 · 영어 아직 말하지 않았어요 | ✓ |
| 13 | 워홀 가서 일하면서 어학원 몇 달 다닐 수 있나요? 최대한 빨리 가고 싶어요. 선샤인코스트 쪽 생각하고 있어요 | 도시 선샤인코스트 · 분야 어학연수 · 시작 2027년 5월(가능한 빨리) · 첫해 예산 아직 말하지 않았어요 | ✓ |
| 14 | 고1 아들이 호주 고등학교로 가고 싶어 해요. 브리즈번이랑 골드코스트 중에 고민인데 학비만 연 3만 불 정도로 생각해요. 영어는 토플 80 정도예요 | 도시 브리즈번 · 골드코스트 · 분야 중·고등학교 · 시작 시작 시기 미정 · 첫해 예산 30,000호주달러 · 학비만 | ✓ |
| 15 | 대학은 졸업했고 와인양조 쪽으로 새로 공부해보고 싶어요. 애들레이드에 대학원 과정 있다던데 석사 말고 그래쥬에잇 디플로마도 있나요? 내년 2월 시작 원해요 | 도시 애들레이드 · 분야 와인 양조 대학원 디플로마 · 시작 2027년 2월 · 첫해 예산 아직 말하지 않았어요 · 영어 아직 말하지 않았어요 | ✓ |
| 16 | 딸이 한국에서 간호대 졸업하고 간호사로 2년 일했는데 호주 간호사 되려면 어떤 과정 들어야 할까요? 영어는 아이엘츠 7 목표로 준비 중이에요 | 도시 도시 미정 · 분야 간호학 · 시작 시작 시기 미정 · 첫해 예산 아직 말하지 않았어요 · 영어 영어 시험 전 | ✓ |
| 17 | 호바트에서 공부하면 학비나 생활비가 좀 저렴하다던데 맞나요? IT 석사 생각하고 있고 예산은 생활비 포함 $60k 정도요 | 도시 호바트 · 분야 IT 석사 · 시작 시작 시기 미정 · 첫해 예산 60,000호주달러 · 생활비 포함 · 영어 아직 말하지 않았어요 | ✓ |
| 18 | 아들이 고등학교 졸업했는데 공부엔 크게 관심이 없어서요ㅎㅎ 호주에서 회계 디플로마 하고 나중에 취업까지 생각하고 있어요. 2,500만 원 정도로 가능할까요? | 도시 도시 미정 · 분야 회계학 디플로마 · 시작 시작 시기 미정 · 첫해 예산 2,500만 원 · 학비만? 생활비 포함? · 영어 아직 말하지 않았어요 | ✓ |
| 19 | 요리 배우고 싶어서 퍼스 쪽 쿠커리 과정 알아보는 중이에요. 영어 시험 아직 안 봤고 2027년 10월 시작 생각해요. 학비는 만 불 정도면 될까요? | 도시 퍼스 · 분야 요리(커머셜 쿠커리) · 시작 2027년 10월 · 첫해 예산 10,000호주달러 · 학비만 · 영어 영어 시험 전 | ✓ |
| 20 | 고3 딸 엄마인데요, 딸이 시드니에서 디자인 학사 하고 싶어 해요. 아이엘츠 6.0 받았어요. 내년 2월 입학 될까요? 1년 학비가 얼마인지도 궁금해요 | 도시 시드니 · 분야 디자인 학사 · 시작 2027년 2월 · 첫해 예산 아직 말하지 않았어요 · 영어 IELTS 6.0 | ✓ |
| 21 | 2028년에 멜버른 가서 간호 학사 하고 싶은데요 지금부터 뭘 준비하면 될까요? 영어는 거의 못해요 | 도시 멜버른 · 분야 간호학 학사 · 시작 2028년 (달 미정) · 첫해 예산 아직 말하지 않았어요 · 영어 영어 기초 | ✓ |
| 22 | 호주 유학 비용 대충 얼마나 드나요? 1년에 2천이면 가능한가요? | 도시 도시 미정 · 분야 분야 미정 · 시작 시작 시기 미정 · 첫해 예산 2,000만 원 · 학비만? 생활비 포함? · 영어 아직 말하지 않았어요 | ✓ |
| 23 | 유아교육 디플로마 듣고 싶어요. PTE 50 받았고요, 브리즈번이 좋을 것 같아요. 내년 초에 시작하고 싶어요 | 도시 브리즈번 · 분야 유아교육 디플로마 · 시작 2027년 (달 미정) · 첫해 예산 아직 말하지 않았어요 · 영어 PTE 50 | ✓ |
| 24 | 고등학교 졸업했고 호텔경영 디플로마 하고 나서 학사로 이어가는 패스웨이 생각 중이에요. 학비는 $30k 안쪽이면 좋겠고 시드니요 | 도시 시드니 · 분야 호텔·관광 경영 디플로마 · 시작 시작 시기 미정 · 첫해 예산 30,000호주달러 · 학비만 · 영어 아직 말하지 않았어요 | ✓ |
| 25 | 중3 아들 내년 7월에 퍼스로 보내려고 하는데요, 영어가 많이 부족해서 어학연수 먼저 하고 고등학교 들어가야 할까요? 생활비까지 7천만 원 정도 생각해요 | 도시 퍼스 · 분야 중·고등학교 · 시작 2027년 7월 · 첫해 예산 7,000만 원 · 생활비 포함 | ✓ |
| 26 | 고등학교 졸업하고 2027년 10월에 퍼스에서 요리 디플로마 하고 싶어요. 예산은 2천5백만 원이고 아이엘츠 5.5 있어요. | 도시 퍼스 · 분야 요리(커머셜 쿠커리) 디플로마 · 시작 2027년 10월 · 첫해 예산 2,500만 원 · 학비만? 생활비 포함? · 영어 IELTS 5.5 | ✓ |

Two notes on the table. "Correct" means understood; a recognised field is shown in our label (요리 → 요리(커머셜 쿠커리)). The engine still asks one follow-up where the ground truth leaves things open (budget scope, month).

**Re-recorded:** `evidence/mobile-journey.mp4` (about 26 s, `isMobile`, uninterrupted, 780 px, poster) and `evidence/phone-first-10s.mp4`.
