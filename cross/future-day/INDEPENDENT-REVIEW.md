> **Note (lead):** this is the independent first-round review of the build *before* the two fix rounds. The fixes and the lead's own re-test are recorded in ACCEPTANCE.md (fix-round sections).

# EduYoung "Future day 2027" — independent review

Reviewer: independent creative director + QA lead (no part in the build).
Date: 2026-12-10. Build reviewed: `12_future-day-2027/site/` served locally on port 8131.
Method: Playwright Chromium. Phone first: 390×844 with touch, mobile UA and `isMobile`. Then 360×780, then desktop 1440×900. Reduced motion was emulated through `reducedMotion: 'reduce'`. Scripts are `review/s1…s9-*.js`. Every capture is logged in `review/captures.json`.

## 1. First impressions

I wrote this section before opening DESIGN-NOTES / ART-DIRECTION / ACCEPTANCE.

- **Restrained and grown-up, but it does not read as a campaign.** The opening is a desaturated stock-style photo of the Story Bridge with a CityCat ferry, and the headline sits in a separate block underneath. It looks like a well-typeset municipal or heritage page, not a student's future. The brief asks for **student life**. There are no people in the frame: the "life" is a ferry about 5% of the frame tall.
- **The headline is good copy.** "그날 아침까지, 함께 준비합니다." is warm and specific. Type and image are stacked, not composed. On a phone the photo takes 56–420 px, and the headline only starts at about 500 px.
- **The "07:40" stamp and ribbon are a real idea.** A clock marker on an arrival-week Monday, with a leader line to the ferry, is the most original thing on the page. It is also the thread that returns in the itinerary's arrival week. On a phone, though, it is small and thin (11–13 px labels), and the phases (오늘/준비/출국) are hidden at 390 px.
- **Motion on the phone is close to invisible.** The sequence ends after about 1 s at 390×844 (see Test 2). On desktop it is a 3-second Ken Burns pull-back on the photo plus a sliding marker. That is tasteful, but very close to "a clip/zoom on stock scenery".
- **The question→plan moment works, and it is the strongest part.** My words stay on screen and are highlighted. Chips fly into labelled condition slots in about 0.5 s. Changed values are struck through with a "바꿈" tag. The comparison is plain and legible.
- **The itinerary is calm, honest and print-friendly.** It reads like a well-made checklist, not yet like a travel publication. The arrival week, a dark band with the photo and a Mon–Sun timetable, is the one spread with real identity.
- **The honesty layer is unusually good.** ◐ "확인 필요" markers appear throughout. It never invents fees. "아직 보내지 않았어요" is shown in the consultant step, and save comes before any contact details.

## 2. Acceptance tests

### Test 1 — Freeze the opening on its first frame: **PARTIAL (leans fail on creative bar)**

Evidence: `t1-390-frame0.png`, `t1-360-frame0.png`, `t1-1440-frame0.png`; end state `t2-390-10000ms.png`, `t2-1440-10000ms.png`; reduced-motion still `t4-reduce-00-opening.png`.

- **Finished?** Yes, technically. Frame 0 is a composed close crop of the ferry under the bridge, with the header, ribbon, headline and composer all in place. Nothing is blank or mid-fade.
- **Professionally art-directed EduYoung campaign?** No.
  - **Subject:** infrastructure, not a student. No human presence, so a family cannot picture their child in it.
  - **Distinctiveness:** a B&W Story Bridge reads as a generic Brisbane tourism or heritage image, and the photo is a CC-BY-SA Wikimedia shot.
  - **Crop at 1440 (frame 0):** a 2× crop of the 900 w file is visibly soft and pixelated on a 820 px panel.
  - **Room for Korean type:** the type never meets the image. The headline is beside it on desktop and below it on phone.
  - **Hierarchy on phone:** in order, photo, a thin ribbon, the headline, then the composer. The question entry starts at y≈620 of 844.
- **Itinerary glimpse:** only the ribbon (06:00–10:00 with one marker) and a one-line text "peek". At 390 px the ribbon is not legible as an itinerary.
- **Consultant action in reach:** yes. The header pill is "상담사와 바로 이야기하기", and a phone link sits under the chips.
- **Address, translations and services moved down:** yes. The office addresses are in the footer only. Good.

### Test 2 — First ten seconds on a phone, then interrupt: **PARTIAL**

Evidence: `t2-390-first10s.mp4`, `t2-390-contact-sheet.png` (4 fps), `t2-390-interrupt.mp4`, `t2-390-interrupt-typing.png`; event trace from `s3-why.js` / `s4-resize.js`.

- **The motion is cut short on the phone (bug).** With mobile emulation (390×844, `isMobile`, touch), the sequence is killed at **~0.8–1.3 s** by a `resize` event that changes no dimensions (innerWidth 390 → 390). The handler in `opening.js` calls `finish()` on *any* resize. On desktop the same sequence runs its full ~4.9 s. Real mobile browsers also fire spurious resizes, from URL-bar show/hide and content-width settling. So on a phone the "memorable moment" is a brief zoom that snaps to the end frame. In the recorded 10 s I could not find a memorable moment.
- **No motion graphic stays visible in normal use.** After the sequence the homepage is completely static. The brief requires at least one original motion graphic visible in normal use. The leader line and marker are that piece, and on a phone they barely play.
- **Interrupt: PASS.** I tapped into the field at 700 ms. Playback stopped immediately, focus landed in `#q`, and Korean typing went in without loss: "시드니 대학원" was typed in 450 ms.

### Test 3 — Unfamiliar questions, then change one constraint: **PARTIAL**

Evidence: `t3-questions.txt` (6 questions plus follow-ups, full text), `t3-*-plan.png`, `t3-*-changed.png`, `t3-client-contact.png`, `t3-client-transform.mp4`, `t3-flow-01…12*.png`, `t3-flow.txt`.

| Question | Cities | Budget kept | Scope asked | No score after "아직 안 봤어요" | Change shows struck old value + consequence | Invented / wrong |
|---|---|---|---|---|---|---|
| Client (BNE vs GC, nursing, 내년 7월, A$35k, no test) | both kept | yes | yes | yes | yes. 7→2028-02: season flips, prep becomes 14 months, a new "시험 결과에 따라 경로 다시 정하기" step is added | **"개강 여부 확인 중"** claims checking is in progress (nobody is checking) |
| Parent, Year 10 son, Sydney vs Melbourne, **2028**, ₩50m | both kept | yes, with a KRW→AUD caveat (good) | yes | n/a | yes. Melbourne→Brisbane is struck through | **"2028년" dropped → "시작 시기 미정"**. No itinerary is produced, so there is nothing to keep |
| Working holiday, then study (Perth, cookery, "2만 불") | single city | yes. Assumes AUD and says so (good) | yes | n/a | yes. 20k→30k is struck through | The **WHV-first sequence is ignored**. The plan is a straight student-visa plan, and only "비자는 등록 이민 상담사가 확인" acknowledges it |
| Accountant, **master's**, Adelaide, Feb, IELTS 6.5 | — | yes | yes ("학비 포함" is genuinely ambiguous, fine) | n/a | yes. Feb→Jul: summer→winter, 2→7 months, DST note removed | **Routes say "회계학 학사 바로 입학", "영어 과정 → 학사", "디플로마 → 학사"**. Wrong study level for a qualified accountant asking for a master's |
| Sydney IT **석사**, no score, ₩100m, Feb 2027 | — | yes | yes | yes | yes. "IELTS 6.0" swaps routes | **Routes again say "IT 학사"**. The Feb-2027 plan puts application, CoE and visa all in "2026년 12월 · 지금", which is not a realistic timeline even with the "빠듯해요" warning |
| Vague ("뭐부터 해야 하나요?") | — | — | — | — | asks for a field (good) | — |

What is right:
- The comparison avoids fabricated fees.
- The time differences are correct: QLD +1 with no DST; Adelaide +1:30 and Sydney +2 in February; Perth −1.
- The seasons, transport card names, and the under-18 welfare caveat are correct.
- 35,000/12 ≈ 2,920 is computed correctly.

The client's own question passes every listed check. However, the **master's→bachelor's error (2 of 6 questions)** and the **dropped year (1 of 6)** are exactly the "beautiful transition into an inaccurate answer" the brief warns against.

Also:
- **One coordinated movement:** yes, but about 0.5 s long. It cannot be replayed, and on the phone it mostly overlaps the quote (`t3-client-300ms.png`). That is not "readable for as long as I need".
- **Ambiguous-scope answer:** after "생활비까지 포함", Yumi plans around it but does not say the practical consequence plainly. The consequence is that A$35k for tuition + living for a nursing degree is very likely short and must be checked against the visa financial-capacity rule. Only the consultant checklist hints at it.

### Test 4 — Reduced motion: **PASS**

Evidence: `t4-reduce-00-opening.png`, `t4-reduce-01-plan.png` … `t4-reduce-12-prepared.png`, `t4-reduce.txt`.

- The opening renders directly in its finished end state: stamp, leader line and marker at 07:40.
- The chips appear in place, with no flight. Edits, strikes, itinerary, save and prepare-request all work.
- No content depends on motion.

## 3. Other checks

- **Itinerary as a publication: PARTIAL.**
  - What works: the cover has the logo, the date, "나의 … 유학 계획", facts, the original quote and the ◐ legend (`t5-1440-plan.png`). Each chapter has a numbered rule line. The arrival week is a dark spread with photo and day-by-day times (`t3-flow-09-iti-02/03.png`). It prints.
  - It reads as a long checklist, not as editorial. There is no phase navigation to move between 준비 / 출국 / 도착 첫 주 / 정착: no anchors, tabs or sticky index, so the only way is scrolling about 4,300 px.
  - Imagery and the motif appear once.
  - After any change, every struck old value stays inline in the "keepable" document and in the consultant summary (`t3-flow-09-iti-00.png`, `t3-flow-11-consult.png`). A family would not share a page that reads "2027년 7월 → 2027년 8월 바뀜" in 20 places.
- **Itinerary layout bug at 390: MAJOR.** After a start-date change, the inline stamp ("07:40 ~~2027년 7월 · 개강 전후~~ → 2027년 8월 · 도착 첫 주 월요일") does not wrap. The layout viewport widens to **473 px** (`innerWidth` 473 against `visualViewport` 390). The phone page then zooms out or scrolls sideways, and the cover is clipped (`t3-flow-09-iti-00.png`, `s9-ov.js` output). The culprits are `.stamp--inline` → `.cover__issuer`, `.cover__facts` and `.cover__q`.
- **Save before contact: PASS.** "계획 저장" stores the plan locally ("이 기기에만 보관돼요"), and "인쇄 · PDF" is offered before the consultant step. No contact details are ever asked (`t3-flow-10-saved.png`).
- **Consultant step honesty: PASS on honesty, PARTIAL on human presence.**
  - What works: it shows the precise issue and five concrete checks. Share toggles are all off by default. The status reads "요청 내용이 준비됐어요 · 아직 보내지 않았어요", with copy plus phone or contact page as the real channels (`t3-flow-12-prepared.png`).
  - The human is one line ("브리즈번 본사 상담팀이 … 확인하고, 비자는 등록 이민 상담사가 맡아요"). It does not say what happens after they call, or how soon. The struck-through diff text leaks into "상담할 문제".
  - The "등록 이민 상담사" and "무료 상담·수속" claims are supported by `07_brand-current-eduyoung-com/BRAND-GUIDE.md`.
- **Keyboard: PASS (minor).**
  - Skip link first. The tab order is logical: conditions → scope chips → follow-up.
  - Enter submits and focus moves to the plan. Esc closes the editor.
  - `#q` has no own focus ring. It relies on the row's underline thickening (`.ask__row:focus-within`), which is weak but present.
- **360 px: PASS** for the opening and the plan. There is no horizontal overflow before an edit; the same overflow bug appears after an edit.
- **On-screen keyboard: PARTIAL.**
  - With `#q` focused and the viewport cut to 390×500, the composer sits at y=560–621, entirely below the visible area (`t5-kbd-q-500h.png`).
  - There is no `visualViewport` handling and no scroll-into-view. Real browsers usually scroll focused fields into view, but then the scene and headline leave the screen.
  - The leader line redraws to a wrong point after the resize.
  - The follow-up composer `#q2` stays visible (438–475 of 500).
- **Console errors:** none across all runs.
- **Weight: PASS.** About 1.07 MB at DPR 3. That includes 288 KB of Google Fonts CSS plus about 330 KB of KR font slices, a 312 KB hero webp and 120 KB of JS. FCP was about 0.8 s locally.
  - Desktop frame 0 and the arrival-week band load the 900 w image and enlarge it, so the photo looks soft.
- **Logo:** the official master-2019 SVGs are byte-identical to `07_brand-current-eduyoung-com/logos/master-2019/svg/`. Inline is used in the header and stacked in the cover and footer. The symbol-U is reused as Yumi's avatar, which is acceptable but blurs brand mark and AI persona.
- **Customer copy:** no demo or prototype wording found.
  - "반영됨" on every slot is fine.
  - "확인 중" (in progress) is the one false status.

## 4. Prioritised fix list (max 10)

1. **BLOCKER — Plan / routes (engine): study level is ignored.**
   - Problem: "석사" or "대학원" questions get bachelor's routes. `t3-level-probe.txt` shows this happens every time: "멜버른 회계 석사 7월", "시드니에서 IT 석사 하고 싶어요" and even "브리즈번 대학원 간호 석사 2028년 2월" all return "… 학사 바로 입학". Master's routes appear only when the builder's own wording is used ("직장인 … IT 석사", `t3-builderq-routes-bachelor.png` shows the passing case).
   - Change: parse level (석사/대학원/MBA/학사/디플로마/고등학교) into the profile, and drive route titles from it, e.g. "회계학 석사 바로 입학", "영어 과정 → 석사", "Graduate Certificate → 석사".
   - Verify: re-run `s6-qs.js` `acct` and `mixed`. No "학사" may appear in routes, cmp or itinerary.
2. **BLOCKER — Plan / conditions: an explicit year is dropped.**
   - Problem: "2028년에 … 보내는" becomes "시작 시기 미정", so no itinerary is produced. The same happens with "아들이 2028년에 시드니 고등학교 가요" and "2028년 시드니 영어 과정" (`t3-level-probe.txt`).
   - Change: accept a year-only start ("2028년", "2028년 초/중반") as a start with month unknown. Then ask for the month, as a chip question: 1월/2월/4월/7월/10월.
   - Verify: `s6-qs.js` `parent` shows "시작 2028년 (달 미정)" and an itinerary, and a month question is asked.
3. **BLOCKER (confirm on a real device) — Opening (phone): motion is killed at about 1 s.** This reproduces under Chromium `isMobile` emulation every run. The builder's frames ran the full sequence, which suggests their context lacked `isMobile`.
   - Change: in `opening.js`, ignore resizes where `innerWidth` is unchanged, and never `finish()` on resize during the first 4 s unless the width changes by more than 40 px. Re-run `layout()` instead.
   - Verify: `s3-why.js` with `isMobile`. `END` should fire at about 4.9 s on 390×844, and a phone recording should show the whole pull-back, leader line and stamp.
4. **MAJOR — Opening (all sizes): no student life; type and scene are not composed.**
   - Change: art-direct a first frame with a person in it. For example, a student on the CityCat deck or at the Kangaroo Point stop at 07:40, cropped tight enough that the ferry and the person carry the frame. Set the Korean headline *on* the image, in a calm sky or water zone, on phone and desktop. Keep the 07:40 stamp and leader line as the hook.
   - Use a 1500/2400 w source at least 2× the displayed zoom, so frame 0 isn't soft.
   - Verify: freeze `?freeze=1` at 390 and 1440. A person must be clearly readable at phone size, the headline must overlap the scene, and there must be no visible upscaling at 2× zoom.
5. **MAJOR — Itinerary cover (390/360): horizontal overflow after any change.**
   - Change: allow `.stamp--inline` and `.chg` to wrap (`white-space: normal; flex-wrap: wrap; min-width: 0`), and give the stamp's old/new values their own lines on a narrow screen.
   - Verify: run `s9-ov.js`. `innerWidth` must stay 390, with zero elements beyond 391 px.
6. **MAJOR — Itinerary / consult: change history pollutes the keepable document.**
   - Change: show struck old values in the plan section only. In the itinerary and the consultant summary, show only current values, plus one dismissible "최근 바뀐 조건: 시작 7월 → 8월" note. Strip `<del>` from the printed and copied output.
   - Verify: after `EYApp.follow('시작을 2027년 8월로…')`, the itinerary and the "상담할 문제" area must contain no `del` elements.
7. **MAJOR — Itinerary: no way to move between phases and too little editorial identity.**
   - Change: add a compact phase index (준비 · 출국 · 도착 첫 주 · 정착 · 그다음) as anchor links that stick under the header, reusing the ribbon styling so the motif carries. Give each chapter one editorial device (a pull fact, the month as a large numeral). Keep the arrival-week spread as the centrepiece.
   - Verify: on a 390 phone, each phase must be reachable in one tap, and Tab must reach the index.
8. **MAJOR — Plan: false status and missing consequences.**
   - Change: replace "개강 여부 확인 중" with "개강 여부 확인 필요". When scope = 생활비 포함 and the amount is low for the field, say the consequence plainly without inventing a number, e.g. "생활비까지 포함이면 학교·숙소 선택 폭이 좁고, 학생비자 재정 증빙 기준과도 맞춰 봐야 해요".
   - For a WHV-first question, add a "워킹홀리데이 기간" phase before 준비, or state clearly that the plan covers only the study part.
   - Verify: grep the rendered text for "확인 중", which must not appear. Re-run `whv`, and the WHV phase or note must be visible.
9. **MINOR — Question→plan movement: too fast to read.**
   - Change: lengthen the flight to about 900–1200 ms, staggered by slot, and add a "다시 보기" link next to "유미가 이해한 조건" that replays the flight. Keep the skip-on-tap behaviour.
   - Verify: frame-step `t3-client-transform.mp4`. Each chip must travel visibly to its slot, and the replay must work.
10. **MINOR — Composer under the keyboard, and focus visibility.**
    - Change: on `#q` focus at ≤ 600 px tall, scroll it into view, keeping the headline above where possible (`visualViewport` resize → `scrollIntoView({block:'center'})`). Give `#q` a visible `:focus-visible` treatment beyond the 1 px underline thickening. Recompute the leader after `visualViewport` resize.
    - Verify: `s8-misc.js` keyboard block. `#q` must be fully inside 0–500 after focus.

## 5. Genuinely strong — keep these

- **The 07:40 idea.** A clock on the arrival-week Monday, a leader line to the ferry, the stamp "07:40 브리즈번강, 캥거루 포인트", and the same stamp opening the arrival week. That is the recognisable thread the brief asks for. Keep it, and give it a person.
- **Quote → condition slots.** The user's own words stay visible and highlighted, with labelled slots and "바꾸기" editors. Strike + "바꿈" + recalculation counts ("바뀐 항목 25개") on change make the consequence visible.
- **Honesty discipline.** ◐ markers, no invented fees, KRW/AUD caveats, "점수는 묻지 않을게요" after "아직 안 봤어요", and correct time zones, seasons and transport facts.
- **Save → print → consult order,** with share toggles off by default and the "아직 보내지 않았어요" status. This is exactly right.
- **Reduced motion and keyboard parity,** zero console errors, and a light page weight with no framework.
- **Copy voice.** "그날 아침까지, 함께 준비합니다." and the warm, plain Korean throughout.

## 6. Overall verdict

**It does not yet meet the brief.** The client's own question passes. The honesty, save-first and consultant mechanics are best-in-class for this project. But three things fail:
- The opening is not a campaign-grade, human scene.
- On a phone its only motion graphic is cut off after about 1 s.
- The engine gives wrong-level answers for postgraduate questions and drops an explicit year.

Fixes 1–5 are needed before this goes to the client.

## Appendix: builder-claims cross-check
Read only after the sections above were written. Sources: `ACCEPTANCE.md` and `evidence/`.

| Builder claim | Independent result |
|---|---|
| Phone sequence runs 0–4.05 s (`evidence/02-phone-*.png`) | Not under `isMobile:true` emulation. A no-op `resize` at about 0.8–1.3 s calls `finish()` (`s3-why.js`, `s4-resize.js`). Without `isMobile` it runs, so the builder's context probably differed. Must be checked on a real phone |
| Unfamiliar question passes (IT 석사, 내후년 초) | True for that exact phrasing. Common variants lose the master's level (fix 1) or the year (fix 2). The 124 engine tests evidently don't cover them |
| 360 px: no horizontal overflow | True at load and after a question. False after a start-date change: the itinerary cover widens the layout to 473 px at 390 (fix 5) |
| Print shows current values only | Plausible, but the on-screen itinerary and the consultant summary keep every struck value (fix 6) |
| Opening "already looks like an art-directed campaign" | Disputed: no people, and type and image are not composed (fix 4) |
| Reduced motion intact, no console errors, honest status copy | Confirmed |
